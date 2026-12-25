"""Locate pages using only numbers given in the catalog, preserving their source."""
import re

NUMBER = r'([1-9]\d*(?:[–—、][1-9]\d*)*)'
PAGE = r'第\s*' + NUMBER + r'\s*页'
PRINTED = re.compile(r'印刷' + PAGE)
BOOK = re.compile(r'^(?:北师大版[一二三四五六七八九]年级[上下]册)?' + PAGE)
VOCABULARY = re.compile(r'^(?:不规则动词表|(?:Unit [1-6]|人名|地名和地点|其他词项) · )' + PAGE)
CONTENTS = re.compile(r'^(?:书中第|人物页序|章首页序|(?:单元|附录)扉页序|学习印记（教学页序|(?:总览|目录)?第)\s*([1-9]\d*)')
LEAF = re.compile(r'#page=([1-9]\d*)$')
IMAGE = re.compile(r'/transcode/image/([1-9]\d*)[.]jpe?g$', re.I)


def locate(row):
    """The first textbook locator is distinct from a later A–Z index or a PDF leaf."""
    text, url = row['location'], row['reference']
    result = {}
    if leaf := LEAF.search(url):
        result['pdf'] = leaf[1]
    elif image := IMAGE.search(url.partition('?')[0]):
        result['image'] = image[1]
    if row['printed']:
        return result
    if re.search('向前推定|人物页序|据目录|按目录|无页脚|未见页码|扉页序|教学页序', text):
        if m := CONTENTS.match(text):
            result['ordinal'] = m[1]
        return result
    if m := re.match(r'^(?:教材)?附页\s*([1-9]\d*)', text):
        result['insert'] = m[1]
        return result
    if re.search('未见印刷页码|未标印刷页码|无印刷页码|无正文页码|未印页码', text):
        return result
    if m := PRINTED.search(text):
        label = '印刷页'
    elif m := BOOK.match(text):
        label = '教材页'
    elif m := VOCABULARY.match(text):
        label = '词表页'
    elif m := re.match('旧印次公开书影' + PAGE, text):
        label = '旧印次书影页'
    else:
        return result
    printed = m[1].replace('—', '–')
    for span in printed.split('、'):
        ends = [int(n) for n in span.split('–')]
        if len(ends) > 2 or ends[0] > ends[-1]:
            raise ValueError(text)
    result['printed'] = printed
    if label != '印刷页':
        result['pageKind'] = label
    return result
