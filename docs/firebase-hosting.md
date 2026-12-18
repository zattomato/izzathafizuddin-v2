# Firebase Hosting authorization

1. In [Google Cloud Shell](https://shell.cloud.google.com/?project=personal-website-izzath),
   use an administrator account for `personal-website-izzath`. From the repository
   root run `bash scripts/setup-hosting.sh`. Review the script first. It enables APIs,
   creates a dedicated deployment account and configures Workload Identity Federation
   for this repository's production workflow. No service account key is needed.
2. Check that the printed provider path matches `workload_identity_provider` in
   `.github/workflows/firebase-hosting.yml`. This identifier is public.
3. Allow a few minutes for IAM changes. Open [Firebase Hosting](https://github.com/zattomato/izzathafizuddin-v2/actions/workflows/firebase-hosting.yml)
   and select **Run workflow** on `prod`. Check the deployment and verification steps.
