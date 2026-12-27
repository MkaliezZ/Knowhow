"""Shared page checks for graph exports and grade worksheets."""
import re


def pack_stem(topic):
    """Map review topic IDs to local file stems, including the two IT catalogs."""
    prefix, _, name = topic.partition('.')
    if prefix == 'it':
        return 'information-technology-senior' if name.startswith('senior-') else 'information-technology'
    return prefix


def page_numbers(entry):
    """Return printed page and platform image number without assuming an offset."""
    location = entry.get('location') or ''
    url = entry['reference']
    page = re.match(r'(?:(?:学生用书|第[1-9]\d*课)?印刷|教材|'
                    r'(?:五四学制语文|统编版五四学制)[一二三四五六七八九]年级[上下]册)'
                    r'第\s*([1-9]\d*(?:–[1-9]\d*)?|[A-Z][1-9]\d*)\s*页', location)
    printed = page[1] if page else ''
    if '–' in printed:
        start, end = map(int, printed.split('–'))
        if start > end:
            raise ValueError('Reversed printed page range')
    detail = location[page.end():] if page else location
    pdf = re.match(r'（(?:PDF\s*(?:文件)?|文件)第\s*([1-9]\d*)\s*页'
                   r'(?:，国家平台第\s*([1-9]\d*)\s*图)?）', detail)
    if pdf:
        if not url.endswith('#page=' + pdf[1]):
            raise ValueError('PDF page conflicts with location')
        return printed, pdf[2] or ''
    platform = re.match(r'（国家平台图([1-9]\d*)）', detail)
    if platform:
        if not url.endswith(('#page=' + platform[1], '/transcode/image/' + platform[1] + '.jpg')):
            raise ValueError('Platform image conflicts with location')
        return printed, platform[1]
    stated = re.search(r'（国家平台第\s*([1-9]\d*)\s*图(?:，本册原图)?）', location)
    if not stated:
        stated = re.search(r'(?: · |，)国家平台第\s*([1-9]\d*)\s*图', location)
    if stated:
        if not url.endswith('/image/' + stated[1] + '.jpg'):
            raise ValueError('Preview number conflicts with location')
        return printed, stated[1]
    image = re.search(r'/transcode/image/([1-9]\d*)\.(?i:jpe?g)\Z', url)
    return printed, image[1] if image else ''


def has_page(entry):
    # Mirror Edition::has_page_reference in src/catalog.rs.
    resource, _, fragment = (entry.get('reference') or '').partition('#')
    path = resource.partition('?')[0]
    fields = [s[5:] for s in fragment.split('&') if s.startswith('page=')]
    if not path.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.gif')):
        return any(re.fullmatch(r'[0-9]+', s) and s.strip('0') for s in fields)
    if fields:
        return False
    return bool(re.search(r'/transcode/image/[0-9]+\.(?i:jpe?g)\Z', path)
                or re.search(r'第\s*[0-9]+(?:\s*[、，,–—至~～-]\s*[0-9]+)*\s*页', entry['location']))
