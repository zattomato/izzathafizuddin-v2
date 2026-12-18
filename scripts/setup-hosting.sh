#!/usr/bin/env bash
# Run once as a project administrator in Google Cloud Shell.
set -euo pipefail
export CLOUDSDK_CORE_PROJECT=personal-website-izzath
project=$CLOUDSDK_CORE_PROJECT
number=$(gcloud projects describe "$project" --format='value(projectNumber)')
pool=portfolio-hosting
account="hosting-deploy@$project.iam.gserviceaccount.com"
resource="projects/$number/locations/global/workloadIdentityPools/$pool"
gcloud services enable iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com firebasehosting.googleapis.com firebase.googleapis.com cloudresourcemanager.googleapis.com

gcloud iam service-accounts describe "$account" >/dev/null 2>&1 ||
  gcloud iam service-accounts create hosting-deploy --display-name="Portfolio Firebase Hosting"
gcloud iam workload-identity-pools describe "$pool" --location=global >/dev/null 2>&1 ||
  gcloud iam workload-identity-pools create "$pool" --location=global

providers=(gcloud iam workload-identity-pools providers)
options=(--location=global --workload-identity-pool="$pool")
condition="assertion.repository_id == '804296226' && assertion.repository_owner_id == '78300419' && assertion.ref == 'refs/heads/prod' && assertion.workflow_ref == 'zattomato/izzathafizuddin-v2/.github/workflows/firebase-hosting.yml@refs/heads/prod' && assertion.event_name in ['push','workflow_dispatch']"
if "${providers[@]}" describe github "${options[@]}" >/dev/null 2>&1; then
  operation=update-oidc
else
  operation=create-oidc
fi
"${providers[@]}" "$operation" github "${options[@]}" \
  --issuer-uri=https://token.actions.githubusercontent.com \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository_id=assertion.repository_id" \
  --attribute-condition="$condition"

gcloud iam service-accounts add-iam-policy-binding "$account" \
  --member="principalSet://iam.googleapis.com/$resource/attribute.repository_id/804296226" \
  --role=roles/iam.workloadIdentityUser --condition=None
for role in roles/firebasehosting.admin roles/serviceusage.serviceUsageConsumer; do
  gcloud projects add-iam-policy-binding "$project" --member="serviceAccount:$account" \
    --role="$role" --condition=None --quiet >/dev/null
done
echo "FIREBASE_WIF_PROVIDER=$resource/providers/github"
