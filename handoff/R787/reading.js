    if (!teacher) {
      readings.replaceChildren(node('h3', '作答提示'),
        node('p', '每题只选一项。请根据题目给出的条件作答，不需要打开原书。'));
      return;
    }
    const item = row.readings[0];
    readings.replaceChildren(node('h3', '补充阅读与课堂设例'), node('p', item.chapter, 'chapter'),
      node('p', item.note, 'note'));
    if (item.reason !== item.note) readings.append(node('p', item.reason, 'note'));
    for (const other of item.links) {
      link(readings, other.label, other.url);
      readings.append(document.createTextNode('　'));
    }
