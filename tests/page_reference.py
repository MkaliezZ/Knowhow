"""Shared page checks for graph exports and grade worksheets."""
import re


def has_page(entry):
    # Mirror Edition::has_page_reference in src/catalog.rs.
    resource, _, fragment = (entry.get('reference') or '').partition('#')
    path = resource.partition('?')[0]
    fields = [s[5:] for s in fragment.split('&') if s.startswith('page=')]
    if not path.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
        return any(re.fullmatch(r'[0-9]+', s) and s.strip('0') for s in fields)
    if fields:
        return False
    return bool(re.search(r'/transcode/image/[0-9]+\.(?i:jpe?g)\Z', path)
                or re.search(r'第\s*[0-9]+(?:\s*[、，,–—至~～-]\s*[0-9]+)*\s*页', entry['location']))
