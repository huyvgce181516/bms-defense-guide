(() => {
  const DATA = window.HUY_MASTERY_DATA;
  if (!DATA) return;

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  };

  const clear = (node) => {
    while (node.firstChild) node.removeChild(node.firstChild);
  };

  const renderKpis = () => {
    const root = document.getElementById('kpiBand');
    if (!root) return;
    clear(root);
    DATA.profile.kpis.forEach((item) => {
      const box = el('div', 'kpi-item');
      box.appendChild(el('div', 'kpi-value tabular', item.value));
      box.appendChild(el('div', 'kpi-label', item.label));
      root.appendChild(box);
    });
  };

  const renderArch5Steps = () => {
    const root = document.getElementById('arch5Steps');
    if (!root) return;
    clear(root);
    DATA.architecture5Steps.forEach((st) => {
      const card = el('article', 'card-outlined');
      card.appendChild(el('div', 'card-title', st.step));
      const pWhat = el('p', 'card-body');
      pWhat.style.marginBottom = '6px';
      pWhat.appendChild(el('strong', '', 'Nhiệm vụ: '));
      pWhat.appendChild(document.createTextNode(st.what));
      card.appendChild(pWhat);

      const pEx = el('p', 'card-body');
      pEx.appendChild(el('strong', '', 'Ví dụ thực tế của bạn: '));
      pEx.appendChild(document.createTextNode(st.example));
      card.appendChild(pEx);
      root.appendChild(card);
    });
  };

  const renderClustersOverview = () => {
    const root = document.getElementById('clustersGrid');
    if (!root) return;
    clear(root);
    DATA.clusters.forEach((c) => {
      const card = el('article', 'card-flat');
      const head = el('div', 'card-title');
      head.appendChild(el('span', '', c.name));
      head.appendChild(el('span', 'tag tag-blue', `${c.ucs.length} UC`));
      card.appendChild(head);

      const pills = el('div', 'tab-bar');
      pills.style.marginBottom = '8px';
      c.ucs.forEach((ucCode) => {
        const a = el('a', 'tag tag-blue', ucCode);
        a.href = `#card-${ucCode}`;
        pills.appendChild(a);
      });
      card.appendChild(pills);
      card.appendChild(el('p', 'card-body', c.desc));
      root.appendChild(card);
    });
  };

  let activeCluster = 'ALL';

  const renderUcDeepDives = () => {
    const filterBar = document.getElementById('clusterFilterBar');
    const quickPills = document.getElementById('ucQuickPills');
    const container = document.getElementById('ucDeepDiveList');
    const searchInput = document.getElementById('ucSearchInput');
    if (!container) return;

    if (filterBar) {
      clear(filterBar);
      const allBtn = el('button', `tab-btn${activeCluster === 'ALL' ? ' is-active' : ''}`, `Tất cả 16 UC`);
      allBtn.type = 'button';
      allBtn.addEventListener('click', () => {
        activeCluster = 'ALL';
        renderUcDeepDives();
      });
      filterBar.appendChild(allBtn);

      DATA.clusters.forEach((c) => {
        const btn = el('button', `tab-btn${activeCluster === c.id ? ' is-active' : ''}`);
        btn.type = 'button';
        btn.appendChild(document.createTextNode(c.name));
        btn.appendChild(el('span', 'tab-count tabular', `${c.ucs.length}`));
        btn.addEventListener('click', () => {
          activeCluster = c.id;
          renderUcDeepDives();
        });
        filterBar.appendChild(btn);
      });
    }

    const kw = (searchInput?.value || '').trim().toLowerCase();
    const filtered = DATA.ucs.filter((u) => {
      if (activeCluster !== 'ALL' && u.clusterId !== activeCluster) return false;
      if (!kw) return true;
      const hay = [
        u.uc, u.title, u.issues, u.roles, u.routes, u.plainMeaning,
        ...u.files.map((f) => `${f.path} ${f.detail}`),
        ...u.flow5Steps,
        u.codeSnippet,
        ...u.codeExplain,
        ...u.standards,
        u.qa.q, u.qa.a
      ].join(' ').toLowerCase();
      return hay.includes(kw);
    });

    if (quickPills) {
      clear(quickPills);
      filtered.forEach((u) => {
        const a = el('a', 'quick-pill', `${u.uc} · ${u.title.split('(')[0].trim()}`);
        a.href = `#card-${u.uc}`;
        quickPills.appendChild(a);
      });
    }

    clear(container);
    if (filtered.length === 0) {
      container.appendChild(el('div', 'empty-state', 'Không tìm thấy Use Case nào khớp từ khóa.'));
      return;
    }

    filtered.forEach((u, idx) => {
      const card = el('article', 'uc-card');
      card.id = `card-${u.uc}`;

      const top = el('div', 'uc-card-top');
      const titleWrap = el('div');
      const badges = el('div', 'tab-bar');
      badges.style.marginBottom = '6px';
      badges.appendChild(el('span', 'tag tag-blue', `${idx + 1}/16 · ${u.uc}`));
      badges.appendChild(el('span', 'tag', u.clusterName));
      badges.appendChild(el('span', 'tag', u.iteration));
      badges.appendChild(el('span', 'tag tag-ok', `Reviewer: ${u.reviewer}`));
      titleWrap.appendChild(badges);
      titleWrap.appendChild(el('h3', 'uc-card-title', `${u.uc}: ${u.title}`));

      const metaLine = el('div', 'uc-meta-line');
      metaLine.textContent = `Issues: ${u.issues} · Vai trò dùng: ${u.roles} · Màn hình: ${u.routes}`;
      titleWrap.appendChild(metaLine);
      top.appendChild(titleWrap);
      card.appendChild(top);

      const b1 = el('div', 'uc-block uc-block-soft');
      b1.appendChild(el('div', 'uc-block-title', '1. Hiểu bản chất trong 10 giây (Ngoài đời làm gì?)'));
      b1.appendChild(el('p', 'card-body uc-lead-text', u.plainMeaning));
      card.appendChild(b1);

      const b2 = el('div', 'uc-block');
      b2.appendChild(el('div', 'uc-block-title', '2. Tọa độ File Code thật 100% trong 3 Repo'));
      const fileGrid = el('div', 'file-list');
      u.files.forEach((f) => {
        const fRow = el('div', 'file-row');
        const fHead = el('div', 'file-row-head');
        fHead.appendChild(el('span', 'tag tag-blue', f.layer));
        fHead.appendChild(el('code', 'file-path', f.path));
        fRow.appendChild(fHead);
        fRow.appendChild(el('div', 'card-body', f.detail));
        fileGrid.appendChild(fRow);
      });
      b2.appendChild(fileGrid);
      card.appendChild(b2);

      const b3 = el('div', 'uc-block');
      b3.appendChild(el('div', 'uc-block-title', '3. Luồng chạy từ Nút bấm xuống Database (5 bước tuần tự)'));
      const stepList = el('div', 'flow-step-list');
      u.flow5Steps.forEach((s) => {
        stepList.appendChild(el('div', 'flow-step-row', s));
      });
      b3.appendChild(stepList);
      card.appendChild(b3);

      const b4 = el('div', 'uc-block');
      b4.appendChild(el('div', 'uc-block-title', '4. Code kỹ thuật bên trong trông như thế nào & Giải thích từng dòng'));
      const pre = el('pre', 'code-box');
      pre.appendChild(el('code', '', u.codeSnippet));
      b4.appendChild(pre);
      const expUl = el('ul', 'clean-list');
      u.codeExplain.forEach((line) => expUl.appendChild(el('li', '', line)));
      b4.appendChild(expUl);
      card.appendChild(b4);

      const b5 = el('div', 'uc-block');
      b5.appendChild(el('div', 'uc-block-title', '5. Quy chuẩn Y tế, Bảo mật & Pháp lý áp dụng ở chức năng này'));
      const stdUl = el('ul', 'clean-list');
      u.standards.forEach((s) => stdUl.appendChild(el('li', '', s)));
      b5.appendChild(stdUl);
      card.appendChild(b5);

      const b6 = el('div', 'uc-block uc-qa-box');
      b6.appendChild(el('div', 'uc-block-title', '6. Hội đồng hay hỏi xoáy câu gì ở UC này & Cách trả lời ăn điểm'));
      const qP = el('p', 'card-body');
      qP.style.marginBottom = '6px';
      qP.style.color = 'var(--ink)';
      qP.appendChild(el('strong', '', 'Hội đồng hỏi: '));
      qP.appendChild(document.createTextNode(u.qa.q));
      b6.appendChild(qP);

      const aP = el('p', 'card-body');
      aP.style.color = 'var(--ink)';
      aP.appendChild(el('strong', '', 'Trả lời chuẩn: '));
      aP.appendChild(document.createTextNode(u.qa.a));
      b6.appendChild(aP);
      card.appendChild(b6);

      container.appendChild(card);
    });
  };

  const renderPocketTable = () => {
    const tbody = document.getElementById('pocketTableBody');
    if (!tbody) return;
    clear(tbody);
    DATA.ucs.forEach((u) => {
      const tr = el('tr');
      const tdUc = el('td');
      const a = el('a', 'tag tag-blue', u.uc);
      a.href = `#card-${u.uc}`;
      tdUc.appendChild(a);
      tr.appendChild(tdUc);

      const tdTitle = el('td');
      tdTitle.appendChild(el('strong', '', u.title));
      tr.appendChild(tdTitle);

      tr.appendChild(el('td', '', u.roles));
      tr.appendChild(el('td', 'mono', u.routes));
      tr.appendChild(el('td', 'mono', u.files.map((f) => f.path.split('/').pop()).join(', ')));
      tbody.appendChild(tr);
    });
  };

  const renderReviewedTable = () => {
    const tbody = document.getElementById('reviewedBody');
    if (!tbody) return;
    clear(tbody);
    DATA.reviewedByHuy.forEach((r) => {
      const tr = el('tr');
      const tdUc = el('td');
      tdUc.appendChild(el('span', 'tag', r.uc));
      tr.appendChild(tdUc);

      const tdT = el('td');
      tdT.appendChild(el('strong', '', r.title));
      tr.appendChild(tdT);

      tr.appendChild(el('td', '', r.author));
      tr.appendChild(el('td', 'tabular', r.it));
      tr.appendChild(el('td', 'mono', r.issues));
      tbody.appendChild(tr);
    });
  };

  const initEvents = () => {
    const ctrl = new AbortController();
    const { signal } = ctrl;

    document.getElementById('ucSearchInput')?.addEventListener('input', renderUcDeepDives, { signal });

    const menuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');
    if (menuBtn && sidebar) {
      menuBtn.addEventListener('click', () => {
        const open = sidebar.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', String(open));
      }, { signal });
      sidebar.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          sidebar.classList.remove('is-open');
          menuBtn.setAttribute('aria-expanded', 'false');
        }, { signal });
      });
    }

    window.addEventListener('beforeunload', () => ctrl.abort(), { once: true });
  };

  renderKpis();
  renderArch5Steps();
  renderClustersOverview();
  renderUcDeepDives();
  renderPocketTable();
  renderReviewedTable();
  initEvents();
})();
