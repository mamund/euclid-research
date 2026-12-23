# Publication release checklist

Apply the v1.0 overlay to the committed v0.14 baseline (7acceb4fdc08bb20e790c1713b974a3f3ee4c80f). Review local changes before staging. The paper retains this candidate revision as its historical reference.

```sh
(cd paper && sha256sum -c euclid-v1.0-SHA256SUMS.txt)
git status --short
git diff
git add README.md CITATION.cff docs/index.html paper/README.md paper/REPOSITORY-RELEASE.md paper/euclid-release-notes-v1.0.md paper/euclid-paper-v1.0.md paper/euclid-paper-v1.0.pdf paper/euclid-paper-source-v1.0.zip paper/euclid-research-supplement-v1.0.zip paper/euclid-v1.0-SHA256SUMS.txt
git commit -m "Publish EUCLID research report v1.0"
git push
git tag -a v1.0.0 -m "EUCLID research publication v1.0"
git push origin v1.0.0
```

Create a GitHub release from the tag using `paper/euclid-release-notes-v1.0.md`. Link to the existing Zenodo deposit; avoid creating a duplicate archival deposit through automated integration. Check the deployed website and DOI after pushing. No remote changes are performed by this overlay.
