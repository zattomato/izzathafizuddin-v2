# izzathafizuddin-v2
Izzat Hafizuddin's Personal Portfolio Website.

## Firebase Hosting

Pushes and pull requests targeting `dev` or `prod` run a clean install, npm audit
(high and critical findings block release), lint and build in `frontend` on Node 24.
Only pushes to `prod` and manual runs on `prod` deploy the checked build.
The workflow compares the live homepage with the built HTML.

### One-time authorization

1. In [Google Cloud Shell](https://shell.cloud.google.com/?project=personal-website-izzath),
   use an administrator account for `personal-website-izzath`. From the repository
   root run `bash scripts/setup-hosting.sh`. Review the script first. It enables APIs,
   creates a dedicated deployment account and configures Workload Identity Federation
   for this repository's production workflow. No service account key is needed.
2. In [Actions variables](https://github.com/zattomato/izzathafizuddin-v2/settings/variables/actions),
   add the repository variable `FIREBASE_WIF_PROVIDER`. Paste only the value after
   the equals sign in the script's last line.
3. Allow a few minutes for IAM changes. Open [Firebase Hosting](https://github.com/zattomato/izzathafizuddin-v2/actions/workflows/firebase-hosting.yml)
   and select **Run workflow** on `prod`. Check the deployment and verification steps.
