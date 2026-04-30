# Troubleshooting: 401 Unauthorized at `/api/auth/login/`

## Problem

After updating `ADMIN_EMAIL` or `ADMIN_PASSWORD` in the `.env` file and restarting the
Django backend (`repairhub-api`), logging in at `/api/auth/login/` returns:

```
401 Unauthorized: /api/auth/login/
[30/Apr/2026 16:03:19] "POST /api/auth/login/ HTTP/1.1" 401 63
```

---

## Root Cause

The most common cause is a **bug in the admin user creation code**. When the code uses
Django's `get_or_create()` (or a plain `if not exists` check) to seed the admin from
environment variables, it **only runs the creation logic once**. If the admin user already
exists in the database, the `.env` values for `ADMIN_PASSWORD` are silently ignored and the
old password hash stays in the database.

### Buggy patterns

**Pattern A — conditional creation only:**

```python
# ❌ Only creates the user. Changing ADMIN_PASSWORD in .env has no effect
#    on an existing admin user.
if not User.objects.filter(email=admin_email).exists():
    User.objects.create_superuser(email=admin_email, password=admin_password)
```

**Pattern B — `get_or_create` with password in `defaults`:**

```python
# ❌ `defaults` are applied only on CREATE. Existing users are never updated.
User.objects.get_or_create(
    email=admin_email,
    defaults={
        "password": make_password(admin_password),
        "is_superuser": True,
        "is_staff": True,
    },
)
```

In both patterns, after the admin user is created for the first time, any subsequent
restart simply finds the existing user and **skips the password update**.

---

## Other Possible Causes

| Cause | How to confirm |
|---|---|
| **Wrong `.env` file location** | The `.env` must be inside `repairhub-api/` (same directory as `manage.py`). |
| **Email mismatch** | The email in the login request must exactly match `ADMIN_EMAIL` in `.env` (case-sensitive). |
| **Server not fully restarted** | Stop the process completely (`Ctrl+C`) and start it again — do not rely on auto-reload. |
| **`.env` not loaded by Django** | Ensure `python-dotenv` or `django-environ` calls `load_dotenv()` / `env.read_env()` at the top of `settings.py`. |

---

## Fix

### Option 1 — Patch the startup / ready() code (permanent fix)

Find the code that seeds the admin user. It is typically in one of:

- `<app>/apps.py` inside the `ready()` method
- `<app>/management/commands/ensure_admin.py`
- A `startup.py` or `signals.py` file

Replace the buggy pattern with a version that **always** updates the password:

```python
import os
from django.contrib.auth import get_user_model


def ensure_admin_user() -> None:
    """Create or update the superuser from environment variables.

    Called from AppConfig.ready() or a management command so that
    changing ADMIN_EMAIL / ADMIN_PASSWORD in .env and restarting the
    server is all that is needed to pick up new credentials.
    """
    User = get_user_model()

    admin_email = os.environ.get("ADMIN_EMAIL", "").strip()
    admin_password = os.environ.get("ADMIN_PASSWORD", "").strip()

    if not admin_email or not admin_password:
        return  # env vars not set — skip silently

    user, created = User.objects.get_or_create(
        email=admin_email,
        defaults={"is_staff": True, "is_superuser": True},
    )

    # ✅ Always update the password so that .env changes take effect on restart.
    user.set_password(admin_password)
    user.is_staff = True
    user.is_superuser = True
    user.save(update_fields=["password", "is_staff", "is_superuser"])

    if created:
        print(f"[startup] Admin user created: {admin_email}")
    else:
        print(f"[startup] Admin user updated: {admin_email}")
```

The key difference from the buggy patterns is the `user.set_password(admin_password)` +
`user.save()` lines **outside** the `if created` branch, so they run on every startup
regardless of whether the user already existed.

### Option 2 — Reset the password immediately (quick fix, no code change)

Run this one-liner against the running database to update the password right now:

```bash
cd repairhub-api

# Using uv (recommended)
uv run python manage.py shell -c "
from django.contrib.auth import get_user_model
User = get_user_model()
u = User.objects.get(email='YOUR_ADMIN_EMAIL')
u.set_password('YOUR_NEW_PASSWORD')
u.save()
print('Password updated successfully')
"

# Or use the built-in management command
uv run python manage.py changepassword YOUR_ADMIN_EMAIL
```

Replace `YOUR_ADMIN_EMAIL` and `YOUR_NEW_PASSWORD` with the values from your `.env` file.

After running either command, you can log in immediately — **no server restart required**.

### Option 3 — Delete the admin user and let it be recreated

If the admin email itself changed (i.e. `ADMIN_EMAIL` is different from the account stored
in the database), the startup code will create a second user but never remove the old one.
Delete the stale account and restart:

```bash
uv run python manage.py shell -c "
from django.contrib.auth import get_user_model
User = get_user_model()
User.objects.filter(email='OLD_ADMIN_EMAIL').delete()
print('Old admin removed')
"
```

Then restart the server and the startup code will create a fresh admin with the new email
and password from `.env`.

---

## Verification Checklist

After applying any of the fixes above, verify the following:

- [ ] `repairhub-api/.env` contains `ADMIN_EMAIL` and `ADMIN_PASSWORD` with the correct values
- [ ] No leading/trailing spaces or surrounding quotes around the values
- [ ] The backend is fully restarted and the startup log shows `Admin user created` or `Admin user updated`
- [ ] Login request body matches the env values exactly (email is case-sensitive)
- [ ] `POST /api/auth/login/` now returns `200 OK` (or `201`) with an auth token

---

## Example `.env` for `repairhub-api/`

```dotenv
SECRET_KEY=your-django-secret-key-here
DEBUG=True
DATABASE_URL=sqlite:///db.sqlite3

# Admin user seeded on startup
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-me-in-production

CORS_ALLOWED_ORIGINS=http://localhost:5173
```

> **Note:** Never commit the `.env` file to version control. Add it to `.gitignore`.
