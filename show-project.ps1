Write-Host "=== PROJECT STRUCTURE ===" -ForegroundColor Cyan

Get-ChildItem -Recurse -File |
Where-Object {
    $_.FullName -notmatch "node_modules" -and
    $_.FullName -notmatch "\.git"
} |
ForEach-Object {
    $_.FullName.Replace((Get-Location).Path, "")
}


Write-Host ""
Write-Host "=== PACKAGE.JSON ===" -ForegroundColor Cyan

Get-Content package.json


Write-Host ""
Write-Host "=== SRC FILES ===" -ForegroundColor Cyan

Get-ChildItem -Path src -Recurse -File |
Where-Object {
    $_.FullName -notmatch "node_modules"
} |
ForEach-Object {
    Write-Host "`n----- $($_.FullName) -----" -ForegroundColor Yellow
    Get-Content $_.FullName
}