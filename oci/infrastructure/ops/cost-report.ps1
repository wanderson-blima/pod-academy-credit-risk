# Quick cost check
# Usage: powershell -File cost-report.ps1

$OCI = "C:\oci-env\Scripts\oci.exe"

# Resource OCIDs (from Terraform output)
$TENANCY_OCID = "ocid1.tenancy.oc1..exemplo"
$ADW_OCID = "ocid1.autonomousdatabase.oc1..exemplo"
$BUDGET_OCID = "ocid1.budget.oc1..exemplo"

Write-Host "=== OCI Cost Report ===" -ForegroundColor Yellow

# Budget status
Write-Host "`n--- Budget ---" -ForegroundColor Cyan
& $OCI budgets budget budget get --budget-id $BUDGET_OCID --query "data.{Name:""display-name"",Amount:amount,Actual:""actual-spend"",Forecast:""forecasted-spend"",State:""lifecycle-state""}" --output table

# ADW status
Write-Host "`n--- ADW Status ---" -ForegroundColor Cyan
& $OCI db autonomous-database get --autonomous-database-id $ADW_OCID --query "data.{State:""lifecycle-state"",ECPUs:""compute-count"",Storage_TB:""data-storage-size-in-tbs"",FreeTier:""is-free-tier""}" --output table

# Alert rules
Write-Host "`n--- Alert Rules ---" -ForegroundColor Cyan
& $OCI budgets budget alert-rule list --budget-id $BUDGET_OCID --query "data[*].{Name:""display-name"",Threshold:threshold,Type:type,State:""lifecycle-state""}" --output table
