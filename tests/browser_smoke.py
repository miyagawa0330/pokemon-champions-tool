"""Five-feature checks with data provenance and honest calculation limits.
Run: python3 tests/browser_smoke.py
Requires Python Playwright and Chromium for development checks only.
"""
import argparse
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--url', help='Also check an already running split application')
parser.add_argument('--file', action='store_true', help='Use file URLs instead of a temporary HTTP server')
parser.add_argument('--webkit', action='store_true', help='Run in Playwright WebKit instead of Chromium')
parser.add_argument('--browser', help='Optional Chromium executable path')
args = parser.parse_args()


def exercise(browser, url, viewport):
    mobile = viewport['width'] < 720
    page = browser.new_page(viewport=viewport, is_mobile=mobile, has_touch=mobile)
    errors = []
    failed = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('requestfailed', lambda r: failed.append(r.url))
    page.set_default_timeout(10000)
    page.clock.set_fixed_time('2027-01-01T01:00:00+09:00')
    page.goto(url, wait_until='load')
    expect(page).to_have_title('ポケモンチャンピオンズ検索ツール')
    assert page.locator('.tab-btn').count() == 5
    assert page.locator('#pokemonNames option').count() == 383
    assert page.locator('#moveNames option').count() == 525
    assert page.locator('#typeSelect option').count() == 18
    expect(page.locator('#dataNotice')).to_contain_text('M-D　適用中')
    expect(page.locator('#dataNotice')).to_contain_text('2026/12/02 11:00〜2027/03/03 10:59')
    expect(page.locator('#dataNotice')).to_contain_text('2027-01-01')
    snapshots = {}

    def snapshot(key, result=None):
        page.locator('h1').click()  # Dismiss suggestions and the caret.
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        snapshots[key] = {
            'html': page.locator(result).inner_html() if result else '',
            'image': page.screenshot(full_page=True, animations='disabled'),
        }

    snapshot('initial')
    page.locator('#searchName').fill('げんがー')
    page.locator('#searchName').dispatch_event('keydown', {'key': 'Enter', 'isComposing': True})
    expect(page.locator('#searchResult')).to_be_empty()
    suggestion = page.locator('.suggestion-btn[data-name="ゲンガー"]')
    expect(suggestion).to_be_visible()
    if mobile:
        suggestion.tap()
    else:
        suggestion.click()
    page.locator('#searchBtn').click()
    expect(page.locator('#searchResult .poke-name').first).to_have_text('ゲンガー')
    expect(page.locator('#searchResult')).to_contain_text('500')
    expect(page.locator('#searchResult')).to_contain_text('参加可能')
    snapshot('search', '#searchResult')

    page.locator('#searchName').fill('メガセグレイブ')
    page.locator('h1').click()
    page.locator('#searchBtn').click()
    expect(page.locator('#searchResult .poke-name')).to_have_text('メガセグレイブ')
    expect(page.locator('#searchResult')).to_contain_text('セグレイブナイト')
    page.locator('#searchName').fill('めがひーどらん')
    page.locator('#searchName').press('Enter')
    expect(page.locator('#searchResult')).to_contain_text('ヒードラナイト')
    expect(page.locator('#searchResult')).to_contain_text('みずがため')
    page.locator('#searchResult summary').click()
    expect(page.locator('#searchResult details p')).to_be_visible()
    expect(page.locator('#searchResult details p')).to_contain_text('マグマストーム')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.locator('#searchName').fill('メガシャリタツ')
    page.locator('#searchName').press('Enter')
    expect(page.locator('#searchResult .poke-name')).to_have_count(3)

    page.locator('#searchName').fill('ﾒｶﾞﾘｻﾞｰﾄﾞﾝＸ')
    page.locator('#searchName').press('Enter')
    expect(page.locator('#searchResult .poke-name').first).to_have_text('メガリザードンX')
    page.locator('#searchName').fill('存在しないポケモン')
    page.locator('#searchBtn').click()
    expect(page.locator('#searchResult .error')).to_contain_text('見つかりませんでした')

    page.locator('[data-tab="compare"]').click()
    expect(page.locator('#compare')).to_be_visible()
    page.locator('#compareA').fill('ゲンガー')
    page.locator('#compareB').fill('メガゲンガー')
    page.locator('h1').click()
    page.locator('#compareBtn').click()
    expect(page.locator('#compareResult tr').last).to_contain_text('500')
    expect(page.locator('#compareResult tr').last).to_contain_text('600')
    expect(page.locator('#compareResult tr').last).to_contain_text('+100')
    snapshot('compare', '#compareResult')

    page.locator('[data-tab="type"]').click()
    page.locator('#typeSelect').select_option('ほのお')
    page.locator('#typeBtn').click()
    expect(page.locator('#typeResult')).to_contain_text('ほのお技で攻撃した場合')
    snapshot('type-attack', '#typeResult')
    page.locator('#typeMode').select_option('defense')
    page.locator('#typeBtn').click()
    expect(page.locator('#typeResult')).to_contain_text('ほのおタイプで受ける場合')
    snapshot('type-defense', '#typeResult')

    page.locator('[data-tab="damage"]').click()
    expect(page.locator('#damage h2')).to_contain_text('簡易・目安')
    expect(page.locator('.calculation-notice')).to_contain_text('特性・道具・天候')
    page.locator('#calculationDetails summary').click()
    expect(page.locator('#calculationDetails')).to_contain_text('てきおうりょく')
    page.locator('#attackerName').fill('ピカチュウ')
    page.locator('#defenderName').fill('ギャラドス')
    page.locator('#moveName').fill('１０まんボルト')
    page.locator('h1').click()
    page.locator('#damageBtn').click()
    expect(page.locator('#damageResult .damage-output')).to_have_text('67.3%〜83.2%')
    expect(page.locator('#damageResult')).to_contain_text('簡易計算の目安')
    expect(page.locator('#damageResult')).to_contain_text('特性・道具・天候')
    snapshot('damage', '#damageResult')
    page.locator('#attackerName').fill('ゲンガー')
    page.locator('#defenderName').fill('カビゴン')
    page.locator('#moveName').fill('シャドーボール')
    page.locator('h1').click()
    page.locator('#damageBtn').click()
    expect(page.locator('#damageResult .damage-output')).to_have_text('0.0%〜0.0%')
    page.locator('#moveName').fill('おにび')
    page.locator('h1').click()
    page.locator('#damageBtn').click()
    expect(page.locator('#damageResult .error')).to_contain_text('計算対象外')

    page.locator('#attackerName').fill('ピカチュウ')
    page.locator('#defenderName').fill('ガブリアス')
    for name, message in [('でんじは', '変化技'), ('ロックブラスト', '連続攻撃'), ('ドラゴンエナジー', '変動威力'), ('ツタこんぼう', '参考技')]:
        page.locator('#moveName').fill(name)
        page.locator('h1').click()
        page.locator('#damageBtn').click()
        expect(page.locator('#damageResult .error')).to_contain_text(message)
        assert page.locator('#damageResult .damage-output').count() == 0

    page.locator('#moveName').fill('マグマストーム')
    page.locator('h1').click()
    page.locator('#damageBtn').click()
    expect(page.locator('#damageResult .error')).to_contain_text('習得技にない')
    page.locator('#attackerName').fill('メガヒードラン')
    page.locator('h1').click()
    page.locator('#damageBtn').click()
    expect(page.locator('#damageResult .error')).to_have_count(0)
    expect(page.locator('#damageResult .damage-output')).to_be_visible()

    page.locator('[data-tab="moveSearch"]').click()
    page.locator('#moveSearchName').fill('しゃどーぼーる')
    page.locator('.suggestion-btn[data-name="シャドーボール"]').click()
    expect(page.locator('#moveSearchResult .move-name').first).to_have_text('シャドーボール')
    expect(page.locator('#moveSearchResult')).to_contain_text('一定確率で相手のとくぼうを下げる')
    snapshot('move-search', '#moveSearchResult')
    page.locator('#moveSearchName').fill('スターアサルト')
    page.locator('h1').click()
    page.locator('#moveSearchBtn').click()
    expect(page.locator('#moveSearchResult')).to_contain_text('170')
    expect(page.locator('#moveSearchResult')).to_contain_text('M-Dの習得あり')
    page.locator('#moveSearchName').fill('はたく')
    page.locator('#moveSearchName').press('Enter')
    expect(page.locator('#moveSearchResult')).to_contain_text('なし（参考技）')
    page.locator('#moveSearchName').fill('存在しない技')
    page.locator('#moveSearchBtn').click()
    expect(page.locator('#moveSearchResult .error')).to_contain_text('見つかりませんでした')
    page.clock.set_fixed_time('2027-03-03T11:00:00+09:00')
    page.reload()
    expect(page.locator('#dataNotice')).to_contain_text('保存版（現行ルールは未確認）')
    page.locator('a[href="previous/index.html"]').click()
    expect(page.locator('#dataNotice')).to_contain_text('現レギュレーションと適用期間：未確認')
    expect(page.locator('#pokemonNames option')).to_have_count(351)
    expect(page.locator('#moveNames option')).to_have_count(515)
    page.locator('#searchName').fill('げんがー')
    page.locator('#searchName').press('Enter')
    expect(page.locator('#searchResult .poke-name').first).to_have_text('ゲンガー')
    assert not errors, errors
    assert not failed, failed
    page.close()
    return snapshots


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server = None
if not args.file:
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(ROOT)))
    Thread(target=server.serve_forever, daemon=True).start()
    base_url = f'http://127.0.0.1:{server.server_port}'

with sync_playwright() as p:
    executable = args.browser or ('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else p.chromium.executable_path)
    browser = p.webkit.launch(headless=True) if args.webkit else p.chromium.launch(executable_path=executable, headless=True)
    for width, height in [(1280, 900), (390, 844)]:
        viewport = {'width': width, 'height': height}
        current = exercise(browser, ((ROOT / 'index.html').as_uri() if args.file else base_url + '/index.html'), viewport)
        assert len(current) == 7
        print(f'PASS: {width}px, all five features, M-D data, expiry, calculation limits, no JavaScript/resource errors', flush=True)
    if args.url:
        exercise(browser, args.url, {'width': 390, 'height': 844})
        print('PASS: HTTP startup and all five features', flush=True)
    browser.close()

if server:
    server.shutdown()
    server.server_close()
