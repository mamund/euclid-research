#!/usr/bin/env bash
# EUCLID v0.15 reference URL audit. GET, follow redirects.
printf 'Reference\tHTTP status\t2xx\tOriginal URL\tFinal URL\n'
while IFS=' ' read -r ref url; do
  result=$(curl -sS -L --max-time 30 -o /dev/null -w '%{http_code} %{url_effective}' "$url")
  status=${result%% *}
  final=${result#* }
  case "$status" in 2??) ok=yes;; 000) ok=unverified;; *) ok=no;; esac
  printf '%s\t%s\t%s\t%s\t%s\n' "$ref" "$status" "$ok" "$url" "$final"
done <<'REFERENCES'
1 https://roy.gbiv.com/pubs/dissertation/fielding_dissertation.pdf
2 https://roy.gbiv.com/untangled/2008/rest-apis-must-be-hypertext-driven
3 https://www.oreilly.com/library/view/building-hypermedia-apis/9781449309497/
4 https://doi.org/10.1007/978-1-4614-9299-3_6
5 https://www.oreilly.com/library/view/restful-web-clients/9781491921890/
6 https://www.rfc-editor.org/rfc/rfc9110.html
7 https://spec.openapis.org/oas/v3.1.1.html
8 https://www.rfc-editor.org/rfc/rfc8288.html
9 https://doi.org/10.18653/v1/2023.emnlp-main.187
10 https://proceedings.iclr.cc/paper_files/paper/2024/hash/28e50ee5b72e90b50e7196fde8ea260e-Abstract-Conference.html
11 https://doi.org/10.1109/NWeSP.2011.6088208
12 https://doi.org/10.1145/3603163.3609077
13 https://aclanthology.org/2025.findings-emnlp.994/
14 https://arxiv.org/abs/2604.18934
15 https://smithy.io/2.0/spec/index.html
16 https://typespec.io/docs/
17 https://alps.io/spec/
18 https://www.rfc-editor.org/rfc/rfc8631.html
19 https://apisjson.org/
20 https://www.rfc-editor.org/rfc/rfc9457.html
REFERENCES
