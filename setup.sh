#!/bin/bash
# One-time setup. Usage: bash setup.sh WORKDIR     (needs pip, npm, GitHub raw)
set -e; W=${1:?work dir}; mkdir -p "$W/data" "$W/maps" "$W/pk"; cd "$W"
python3 -c "import cairocffi,cv2,numpy,shapely" 2>/dev/null || pip install --break-system-packages -q cairocffi opencv-python-headless numpy shapely
[ -f data/tex/mpl_toolkits/basemap_data/bmng.jpg ] || { pip download -q basemap-data basemap-data-hires --no-deps -d pk; for f in pk/basemap_data-*.whl pk/basemap_data-*.tar.gz; do [ -f "$f" ] && { mkdir -p data/tex; case $f in *.whl) unzip -qo "$f" -d data/tex;; *) tar xzf "$f" -C data/tex --strip-components=1;; esac; }; done; for f in pk/basemap_data_hires*; do mkdir -p data/gs; case $f in *.whl) unzip -qo "$f" -d data/gs;; *) tar xzf "$f" -C data/gs --strip-components=1;; esac; done; }
for n in ne_10m_admin_0_countries ne_10m_land ne_10m_admin_1_states_provinces ne_10m_rivers_lake_centerlines;do [ -s data/$n.geojson ] || curl -sfL -o data/$n.geojson https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/$n.geojson || echo "missing $n";done
fc-list | grep -qi "Anton" && fc-list | grep -qi "Montserrat" || { mkdir -p ~/.fonts pk/f; cd pk/f; for p in @expo-google-fonts/anton @expo-google-fonts/montserrat;do npm pack --silent $p >/dev/null && for t in *.tgz;do tar xzf $t; done; find package -name "*.ttf" -exec cp {} ~/.fonts/ \; ; rm -rf package *.tgz; done; cd - >/dev/null; fc-cache -f; }
[ -d data/flags ] || { cd pk; npm pack --silent flag-icons >/dev/null && tar xzf flag-icons-*.tgz && mkdir -p ../data/flags && cp package/flags/4x3/*.svg ../data/flags/; cd ..; }
for p in sfx-brain-kit media-cut-workbench-sounds-sfx game-sound-effects;do [ -d data/sfx/$p ] || { mkdir -p data/sfx/$p; (cd pk && f=$(npm pack --silent $p) && tar xzf $f -C ../data/sfx/$p) || echo "sfx pack $p missing"; };done
echo READY; ls data
