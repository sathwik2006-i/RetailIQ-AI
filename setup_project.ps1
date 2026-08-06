Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "     RetailIQ AI Project Bootstrap" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

$folders = @(
"backend/app",
"backend/app/api",
"backend/app/api/v1",
"backend/app/core",
"backend/app/db",
"backend/app/models",
"backend/app/schemas",
"backend/app/repositories",
"backend/app/services",

"backend/app/engines",
"backend/app/engines/validation",
"backend/app/engines/normalization",
"backend/app/engines/business_facts",
"backend/app/engines/analytics",
"backend/app/engines/intelligence",
"backend/app/engines/ai",
"backend/app/engines/reports",

"backend/app/enums",
"backend/app/blueprints",
"backend/app/utils",
"backend/app/workers",

"backend/tests",
"backend/alembic",

"docker/backend"
)

foreach ($folder in $folders) {
    New-Item -ItemType Directory -Force -Path $folder | Out-Null
}

$pyFiles = @(
"backend/app/__init__.py",

"backend/app/main.py",

"backend/app/api/__init__.py",
"backend/app/api/v1/__init__.py",
"backend/app/api/v1/auth.py",
"backend/app/api/v1/businesses.py",
"backend/app/api/v1/snapshots.py",
"backend/app/api/v1/dashboard.py",
"backend/app/api/v1/reports.py",

"backend/app/core/__init__.py",
"backend/app/core/config.py",
"backend/app/core/security.py",
"backend/app/core/logging.py",
"backend/app/core/exceptions.py",
"backend/app/core/constants.py",

"backend/app/db/__init__.py",
"backend/app/db/base.py",
"backend/app/db/session.py",
"backend/app/db/mixins.py",
"backend/app/db/init_db.py",

"backend/app/models/__init__.py",
"backend/app/schemas/__init__.py",
"backend/app/repositories/__init__.py",
"backend/app/services/__init__.py",

"backend/app/engines/__init__.py",
"backend/app/engines/validation/__init__.py",
"backend/app/engines/normalization/__init__.py",
"backend/app/engines/business_facts/__init__.py",
"backend/app/engines/analytics/__init__.py",
"backend/app/engines/intelligence/__init__.py",
"backend/app/engines/ai/__init__.py",
"backend/app/engines/reports/__init__.py",

"backend/app/enums/__init__.py",

"backend/app/utils/__init__.py",
"backend/app/workers/__init__.py",

"backend/tests/__init__.py"
)

foreach ($file in $pyFiles) {
    if (!(Test-Path $file)) {
        New-Item -ItemType File -Path $file | Out-Null
    }
}

$jsonFiles = @(
"backend/app/blueprints/grocery.json",
"backend/app/blueprints/restaurant.json",
"backend/app/blueprints/pharmacy.json",
"backend/app/blueprints/bakery.json",
"backend/app/blueprints/electronics.json",
"backend/app/blueprints/clothing.json"
)

foreach ($file in $jsonFiles) {
    if (!(Test-Path $file)) {
        "{}" | Set-Content $file
    }
}

$textFiles = @(
"backend/requirements.txt",
"backend/pyproject.toml",
"backend/Dockerfile"
)

foreach ($file in $textFiles) {
    if (!(Test-Path $file)) {
        New-Item -ItemType File -Path $file | Out-Null
    }
}

Write-Host ""
Write-Host "Project structure created successfully!" -ForegroundColor Green
Write-Host ""