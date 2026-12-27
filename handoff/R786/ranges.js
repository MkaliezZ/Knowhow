// A lesson includes all pages between its first and last printed folios.
      const range = /^(印刷|pdf)第(\d+)–(\d+)页·(印刷|pdf)第(\d+)–(\d+)页$/.exec(normalized(item.page));
      if (range) {
        const span = (kind, start, end) => Array.from({length: Number(end) - Number(start) + 1},
          (_, i) => ({kind, number: Number(start) + i}));
        return [...span(...range.slice(1, 4)), ...span(...range.slice(4))];
      }
