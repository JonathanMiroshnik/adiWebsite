#!/usr/bin/env python3
"""Download Adi Sened work photos from Wikimedia Commons (CC BY-SA) into assets/img.

Each entry: (commons hash path, remote filename, local slug).
Downloads a web-sized 1100px thumbnail from the Wikimedia thumb service and
derives a 550px card thumbnail with ImageMagick.
"""
import os
import subprocess
import urllib.parse
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG_DIR = os.path.join(ROOT, "assets", "img")
THUMB_DIR = os.path.join(IMG_DIR, "thumbs")
# Wikimedia only serves a fixed set of thumbnail widths:
# 20, 40, 60, 120, 250, 330, 500, 960, 1280, 1920, 3840 (see mediawiki.org:Common_thumbnail_sizes)
WIDTH = 1280
THUMB_WIDTH = 500
UA = "AdiSenedPortfolio/1.0 (static portfolio site build)"

IMAGES = [
    ("b/be", "Adisened2012.jpg", "artist-portrait-2012"),
    ("0/08", "Adi_Sened_-_'This_is_not_a_pop_up'_exhabition_in_HaShuk_street,_August_2024.jpg", "this-is-not-a-pop-up-2024"),
    ("6/65", "Adi_Sened_Helena_Rubinstein_001.JPG", "inside-job-01"),
    ("b/b7", "Adi_Sened_Helena_Rubinstein_002.JPG", "inside-job-02"),
    ("2/28", "Adi_Sened_Kufsonim_central_bus_station_01.jpg", "kufsonim-cbs-01"),
    ("2/25", "Adi_Sened_Kufsonim_central_bus_station_02.jpg", "kufsonim-cbs-02"),
    ("b/b5", "Adi_Sened_Kufsonim_central_bus_station_03.jpg", "kufsonim-cbs-03"),
    ("3/36", "Adi_Sened_Kufsonim_central_bus_station_04.jpg", "kufsonim-cbs-04"),
    ("5/5b", "Adi_Sened_Kufsonim_central_bus_station_05.jpg", "kufsonim-cbs-05"),
    ("4/49", "Adi_Sened_Kufsonim_central_bus_station_06.jpg", "kufsonim-cbs-06"),
    ("9/9b", "Adi_Sened_in_Tel_Aviv_central_bus_station_02.jpg", "bus-station-01"),
    ("f/f0", "Adi_Sened_in_Tel_Aviv_central_bus_station.jpg", "bus-station-02"),
    ("c/c7", "Adi_Sened_cut.jpg", "cut-out-vertical"),
    ("5/59", "Adi_Sened_cut_in_Irus_street_Tel_Aviv.jpg", "cut-out-irus"),
    ("c/ce", "Adi_Sened_Cut_out_square_Kibuc_Galuyot_street.jpg", "cut-out-kibbutz-galuyot"),
    ("7/7d", "ID_and_Adi_Sened_Cut_out_squares_In_Bar_Yohay_street.jpg", "cut-out-bar-yohay"),
    ("4/4b", "Adi_Sened_in_HaAliya_street_Tel_Aviv_01.jpg", "haaliya-01"),
    ("c/c2", "Adi_Sened_in_HaAliya_street_Tel_Aviv_02.jpg", "haaliya-02"),
    ("7/78", "Adi_Sened_in_HaGara_street_Tel_Aviv_01.jpg", "hagara-01"),
    ("a/ac", "Adi_Sened_in_HaGara_street_Tel_Aviv_02.jpg", "hagara-02"),
    ("f/f8", "Adi_Sened_in_Kibbutz_Galuyot_street_Tel_Aviv_01.jpg", "kibbutz-galuyot-01"),
    ("e/e4", "Adi_Sened_in_Kibbutz_Galuyot_street_Tel_Aviv_02.jpg", "kibbutz-galuyot-02"),
    ("b/b0", "Adi_sened_and_Ridetu_in_Kibutz_Galuyot_sterrt_Tel_Aviv.jpg", "collab-ridetu-kibbutz-galuyot"),
    ("c/c4", "Adi_Sened_and_Im.Noki_in_HaAliya_street_Tel_Aviv.jpg", "collab-im-noki-haaliya"),
    ("c/c2", "Adi_Sened_in_Rambam_street_Tel_Aviv_-_Pick_your_shit_(dog).jpg", "rambam-dog"),
    ("7/77", "Adi_Sened_in_Rambam_street_Tel_Aviv_-_Themis.jpg", "rambam-themis"),
    ("7/7e", "Adi_Sened_in_Rambam_street_Tel_Aviv.jpg", "rambam-street"),
    ("2/2d", "Adi_Sened_in_Salame_street_Tel_Aviv.jpg", "salame-street"),
    ("2/2f", "Adi_Sened_in_Shoken_street_Tel_Aviv.jpg", "shoken-street"),
    ("7/74", "Adi_Sened_in_Abulafia_street_Tel_Aviv.jpg", "abulafia-street"),
    ("b/b5", "Adi_Sened_in_Baal_HaAkeda_street_Tel_Aviv.jpg", "baal-haakeda-street"),
    ("c/c1", "Adi_Sened_in_De_Fijotto_street_Tel_Aviv.jpg", "de-fijotto-street"),
    ("e/ed", "Adi_Sened_in_Vital_Haim_street.jpg", "vital-haim-street"),
    ("7/78", "Adi_sened_Chelnov_street.jpg", "chelnov-street"),
    ("e/e5", "Adi_Sened_in_Givat_Haviva.jpg", "givat-haviva"),
    ("b/b2", "Adi_Sened_in_HaMelech_Hiram_street.jpg", "hamelech-hiram-jaffa"),
    ("a/a6", "Skull_by_Adi_Sened_in_Shlabim_street.jpg", "skull-shlabim"),
    ("9/9b", "ADISENED4.jpg", "balfour-street"),
    ("0/0b", "ADISENED5.jpg", "yehuda-halevi-01"),
    ("a/a7", "ADISENED6.jpg", "yehuda-halevi-02"),
    ("c/cd", "Adisened.jpg", "kufsonim-classic"),
    ("f/ff", "Adisened3.jpg", "mixed-media-iron"),
    ("2/27", "Adisined2012.jpg", "mixed-media-monitor"),
    ("6/66", "Kufson_Kiryat_HaMelacha.jpg", "kufson-kiryat-hamelacha"),
    ("5/5e", "Kufsonim_Poriya_street.jpg", "poriya-01"),
    ("7/71", "Kufsonim_in_Poriya_street_02.jpg", "poriya-02"),
    ("8/88", "Kufsonim_in_Poriya_street_03.jpg", "poriya-03"),
    ("3/33", "Old_Kufson_Adi_Sened.jpg", "old-kufson"),
    ("d/de", "Old_Kufson_Chelnov_Street.jpg", "old-kufson-chelnov"),
    ("b/b0", "99055_graffiti_in_the_florentine_neighborhood_PikiWiki_Israel.jpg", "florentin-scene"),
    ("1/18", "Betty_Nudler,_Kufsonim_by_Adi_Sened_in_Jerusalem_old_train_station.jpg", "kufsonim-jerusalem-train-station"),
    ("d/de", "PikiWiki_Israel_57983_graffiti_at_jaffa_port_2019.jpg", "jaffa-port-2019"),
    ("5/54", "LostKoi_and_Adi_Sened_in_Eilat_street_Tel_Aviv.jpg", "collab-lostkoi-eilat"),
    ("b/b7", "Rannovekart_and_Adi_Sened_in_Mohilever_street.jpg", "collab-rannovekart-mohilever"),
]


def thumb_url(hashpath: str, filename: str, width: int) -> str:
    encoded = urllib.parse.quote(filename)
    return (
        "https://upload.wikimedia.org/wikipedia/commons/thumb/"
        f"{hashpath}/{encoded}/{width}px-{encoded}"
    )


def curl(url: str) -> bytes:
    """Fetch with curl (Wikimedia rejects urllib-style clients)."""
    out = subprocess.run(
        ["curl", "-sS", "-L", "--fail", "-A", UA, url],
        capture_output=True,
    )
    if out.returncode != 0:
        raise RuntimeError(out.stderr.decode("utf-8", "replace").strip()[:200])
    return out.stdout


def fetch(item):
    hashpath, filename, slug = item
    dest = os.path.join(IMG_DIR, slug + ".jpg")
    thumb_dest = os.path.join(THUMB_DIR, slug + ".jpg")
    if os.path.exists(dest) and os.path.exists(thumb_dest):
        return f"skip {slug}"
    url = thumb_url(hashpath, filename, WIDTH)
    try:
        data = curl(url)
    except Exception as exc:  # e.g. image smaller than the requested thumb
        try:
            data = curl(
                "https://upload.wikimedia.org/wikipedia/commons/"
                f"{hashpath}/{urllib.parse.quote(filename)}"
            )
            print(f"fallback {slug}: {exc}")
        except Exception as exc2:
            return f"FAIL {slug}: {exc2}"
    with open(dest, "wb") as fh:
        fh.write(data)
    subprocess.run(
        ["convert", dest, "-resize", f"{THUMB_WIDTH}x", "-quality", "82", thumb_dest],
        check=True,
        capture_output=True,
    )
    return f"ok {slug} ({len(data) // 1024} KB)"


def main():
    os.makedirs(THUMB_DIR, exist_ok=True)
    with ThreadPoolExecutor(max_workers=6) as pool:
        for result in pool.map(fetch, IMAGES):
            print(result)


if __name__ == "__main__":
    main()