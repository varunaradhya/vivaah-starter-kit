# --------------------------------------------------------------
# PowerShell helper to bootstrap the Vivaah starter project.
# --------------------------------------------------------------
Write-Host "=== Vivaah Starter – Local setup ===" -ForegroundColor Cyan

# 1️⃣ Verify Node.js is installed
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Error "❌ Node.js is NOT installed or not on PATH. Download from https://nodejs.org and install it first."
    exit 1
}
node -v

# 2️⃣ Verify pnpm (preferred) – fall back to npm if pnpm missing
if (Get-Command pnpm -ErrorAction SilentlyContinue) {
    $pkgMgr = "pnpm"
} elseif (Get-Command npm -ErrorAction SilentlyContinue) {
    $pkgMgr = "npm"
} else {
    Write-Error "❌ Neither pnpm nor npm found. Install Node.js (which includes npm) or install pnpm (`npm i -g pnpm`)."
    exit 1
}
Write-Host "✅ Package manager detected: $pkgMgr"

# 3️⃣ Install dependencies (outside the sandbox – this is a local command)
Write-Host "Installing project dependencies..."
& $pkgMgr install
if ($LASTEXITCODE -ne 0) {
    Write-Error "❌ Dependency installation failed."
    exit $LASTEXITCODE
}
Write-Host "✅ Dependencies installed."

# 4️⃣ Run a quick TypeScript check
Write-Host "Running TypeScript type‑check..."
npx tsc --noEmit
if ($LASTEXITCODE -ne 0) {
    Write-Warning "⚠️ TypeScript reported errors – review them before proceeding."
} else {
    Write-Host "✅ TypeScript check passed."
}

# 5️⃣ Start the dev server
Write-Host "Starting Next.js dev server (http://localhost:3000)..."
npm run dev   # works with both npm and pnpm scripts
