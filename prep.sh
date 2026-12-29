#!/bin/bash
# builds every map into ./w/maps (needs pip, npm, internet)
set -e; cd "$(dirname "$0")"; mkdir -p ~/.fonts w/maps w/data; cp fonts/*.ttf ~/.fonts/; fc-cache -f
bash setup.sh "$PWD/w"; cp caps.json w/
curl -sSfL --retry 5 -o w/data/units.geojson https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_map_units.geojson
export MAPWORK="$PWD/w"; python3 tiles.py; python3 maps.py
