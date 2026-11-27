(() => {
  const DATA = window.BMS_GUIDE_DATA;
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

  const createChevronSvg = () => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'icon icon-sm qa-chevron');
    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    poly.setAttribute('points', '6 9 12 15 18 9');
    svg.appendChild(poly);
    return svg;
  };

  const renderKpis = (targetId, items) => {
    const root = document.getElementById(targetId);
    if (!root) return;
    clear(root);
    items.forEach((item) => {
      const box = el('div', 'kpi-item');
      box.appendChild(el('div', 'kpi-value tabular', item.value));
      box.appendChild(el('div', 'kpi-label', item.label));
      root.appendChild(box);
    });
  };

  const renderArchitecture = () => {
    const root = document.getElementById('archDiagram');
    if (root) {
      clear(root);
      const buildCol = (head, list) => {
        const col = el('div', 'arch-col');
        col.appendChild(el('div', 'arch-col-head', head));
        list.forEach((item) => {
          const box = el('div', 'arch-box');
          box.appendChild(el('strong', '', item.title));
          box.appendChild(el('span', '', item.desc));
          col.appendChild(box);
        });
        return col;
      };
      const buildArrow = (top, bottom) => {
        const wrap = el('div', 'arch-arrow');
        wrap.appendChild(el('span', '', top));
        wrap.appendChild(el('span', '', '↔'));
        wrap.appendChild(el('span', '', bottom));
        return wrap;
      };
      root.appendChild(buildCol('Clients & IoT', DATA.architecture.clients));
      root.appendChild(buildArrow('HTTPS / JSON', 'JWT + MQTT'));
      root.appendChild(buildCol('bms-backend (.NET 10 MVC Monolith)', DATA.architecture.backend));
      root.appendChild(buildArrow('MongoDriver', 'Webhook / SMTP'));
      root.appendChild(buildCol('Data & External', DATA.architecture.infra));
    }

    const cards = document.getElementById('stackCards');
    if (cards) {
      clear(cards);
      DATA.stackCards.forEach((c) => {
        const card = el('article', 'card-flat');
        const head = el('div', 'card-title');
        head.appendChild(el('span', '', c.title));
        head.appendChild(el('span', 'tag tag-blue', c.tag));
        card.appendChild(head);
        card.appendChild(el('p', 'card-body', c.body));
        cards.appendChild(card);
      });
    }
  };

  const renderBenchmarksAndScope = () => {
    const tbody = document.getElementById('benchmarkBody');
    if (tbody) {
      clear(tbody);
      DATA.benchmarks.forEach((row) => {
        const tr = el('tr');
        const td0 = el('td');
        td0.appendChild(el('strong', '', row.name));
        tr.appendChild(td0);
        tr.appendChild(el('td', '', row.strong));
        tr.appendChild(el('td', '', row.limit));
        tr.appendChild(el('td', '', row.bms));
        tbody.appendChild(tr);
      });
    }

    const scopeRoot = document.getElementById('scopeCards');
    if (scopeRoot) {
      clear(scopeRoot);
      DATA.scopeCards.forEach((sc) => {
        const card = el('article', 'card-outlined');
        const head = el('div', 'card-title');
        head.appendChild(el('span', '', sc.title));
        head.appendChild(el('span', `tag ${sc.tagClass}`, sc.tag));
        card.appendChild(head);
        const ul = el('ul', 'clean-list');
        sc.items.forEach((txt) => ul.appendChild(el('li', '', txt)));
        card.appendChild(ul);
        scopeRoot.appendChild(card);
      });
    }
  };

  let activeStepIdx = 0;
  const renderMainFlow = () => {
    const track = document.getElementById('flowTrack');
    const detail = document.getElementById('flowDetail');
    if (!track || !detail) return;
    clear(track);
    DATA.mainFlow.forEach((step, idx) => {
      const btn = el('button', `flow-step-btn${idx === activeStepIdx ? ' is-active' : ''}`);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === activeStepIdx));
      btn.appendChild(el('span', 'flow-step-num', step.step));
      btn.appendChild(el('span', 'flow-step-name', step.short));
      btn.appendChild(el('span', 'flow-step-role', step.role));
      btn.addEventListener('click', () => {
        activeStepIdx = idx;
        renderMainFlow();
      });
      track.appendChild(btn);
    });

    const cur = DATA.mainFlow[activeStepIdx];
    clear(detail);

    const top = el('div', 'flow-detail-top');
    const titleBox = el('div');
    titleBox.appendChild(el('h3', '', `${cur.step}: ${cur.short}`));
    titleBox.appendChild(el('div', 'card-body', `Người phụ trách code: ${cur.owners}`));
    top.appendChild(titleBox);

    const metaTags = el('div', 'tab-bar');
    metaTags.style.marginBottom = '0';
    metaTags.appendChild(el('span', 'tag tag-blue', cur.role));
    metaTags.appendChild(el('span', 'tag', `Demo: ${cur.account}`));
    top.appendChild(metaTags);
    detail.appendChild(top);

    const story = el('p', 'card-body');
    story.style.marginBottom = '20px';
    story.style.fontSize = '15px';
    story.style.color = 'var(--ink)';
    story.textContent = cur.plainStory;
    detail.appendChild(story);

    const grid = el('div', 'flow-detail-grid');

    const left = el('div', 'card-flat');
    left.appendChild(el('div', 'card-title', 'Thao tác thực tế khi demo (bấm từng nút)'));
    const actList = el('ol', 'clean-list');
    cur.actions.forEach((a) => actList.appendChild(el('li', '', a)));
    left.appendChild(actList);
    const routesWrap = el('div', 'tab-bar');
    routesWrap.style.marginTop = '14px';
    routesWrap.style.marginBottom = '0';
    cur.routes.forEach((r) => routesWrap.appendChild(el('span', 'tag', r)));
    left.appendChild(routesWrap);

    const right = el('div', 'card-outlined');
    right.appendChild(el('div', 'card-title', 'Bên dưới hệ thống chạy gì? (Nói khi bị hỏi kỹ thuật)'));
    const techList = el('ul', 'clean-list');
    cur.tech.forEach((t) => techList.appendChild(el('li', '', t)));
    right.appendChild(techList);

    grid.appendChild(left);
    grid.appendChild(right);
    detail.appendChild(grid);
  };

  const renderStateChain = (targetId, states) => {
    const root = document.getElementById(targetId);
    if (!root) return;
    clear(root);
    states.forEach((st, idx) => {
      const node = el('div', 'state-node');
      node.appendChild(el('strong', '', st.code));
      node.appendChild(el('span', '', st.label));
      root.appendChild(node);
      if (idx < states.length - 1) {
        root.appendChild(el('span', 'state-arrow', '→'));
      }
    });
  };

  const renderBranches = () => {
    const root = document.getElementById('branchGrid');
    if (!root) return;
    clear(root);
    DATA.branches.forEach((b) => {
      const card = el('article', 'card-outlined');
      const head = el('div', 'card-title');
      head.appendChild(el('span', '', b.title));
      head.appendChild(el('span', `tag ${b.tagClass}`, b.tag));
      card.appendChild(head);

      const whenP = el('p', 'card-body');
      whenP.style.marginBottom = '8px';
      whenP.appendChild(el('strong', '', 'Khi nào xảy ra: '));
      whenP.appendChild(document.createTextNode(b.when));
      card.appendChild(whenP);

      const howP = el('p', 'card-body');
      howP.appendChild(el('strong', '', 'Hệ thống xử lý thật: '));
      howP.appendChild(document.createTextNode(b.how));
      card.appendChild(howP);

      root.appendChild(card);
    });
  };

  const renderRoles = () => {
    const root = document.getElementById('rolesGrid');
    if (!root) return;
    clear(root);
    DATA.roles.forEach((r) => {
      const card = el('article', 'card-flat');
      const head = el('div', 'card-title');
      head.appendChild(el('span', '', r.name));
      head.appendChild(el('span', 'tag tag-blue', r.id));
      card.appendChild(head);

      const acc = el('div', 'mono');
      acc.style.fontSize = '12px';
      acc.style.color = 'var(--muted)';
      acc.style.marginBottom = '10px';
      acc.textContent = `Demo: ${r.account}`;
      card.appendChild(acc);

      const pCan = el('p', 'card-body');
      pCan.style.marginBottom = '8px';
      pCan.appendChild(el('strong', '', 'Được làm: '));
      pCan.appendChild(document.createTextNode(r.can));
      card.appendChild(pCan);

      const pNo = el('p', 'card-body');
      pNo.appendChild(el('strong', '', 'Bị cấm: '));
      pNo.appendChild(document.createTextNode(r.cannot));
      card.appendChild(pNo);

      root.appendChild(card);
    });
  };

  const renderTeamSummary = () => {
    const tbody = document.getElementById('teamSummaryBody');
    if (!tbody) return;
    clear(tbody);
    DATA.members.forEach((m, idx) => {
      const tr = el('tr');
      const tdName = el('td');
      const btn = el('button', 'member-jump-btn');
      btn.type = 'button';
      btn.appendChild(el('strong', '', m.name));
      btn.appendChild(el('span', 'mono muted-inline', ` · ${m.mssv}`));
      btn.addEventListener('click', () => {
        activeMemberIdx = idx;
        renderMembers();
      });
      tdName.appendChild(btn);
      tr.appendChild(tdName);

      tr.appendChild(el('td', 'tabular', `${m.uniqueUcCount} UC · ${m.issueCount} issues (${m.reviewCount} review)`));

      const tdGit = el('td', 'tabular');
      tdGit.appendChild(el('strong', '', `${m.commits.total} commits`));
      tdGit.appendChild(document.createTextNode(` (${m.commits.be} BE / ${m.commits.web} Web / ${m.commits.mobile} Mob)`));
      tr.appendChild(tdGit);

      tr.appendChild(el('td', '', m.raci));
      tbody.appendChild(tr);
    });
  };

  let activeMemberIdx = 1;
  const renderMembers = () => {
    const tabs = document.getElementById('memberTabs');
    const header = document.getElementById('memberHeader');
    const tbody = document.getElementById('memberUcBody');
    const searchInput = document.getElementById('ucSearch');
    const iterSelect = document.getElementById('ucIterFilter');
    if (!tabs || !header || !tbody) return;

    clear(tabs);
    DATA.members.forEach((m, idx) => {
      const btn = el('button', `tab-btn${idx === activeMemberIdx ? ' is-active' : ''}`);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === activeMemberIdx));
      btn.appendChild(document.createTextNode(m.name));
      btn.appendChild(el('span', 'tab-count tabular', `${m.uniqueUcCount} UC`));
      btn.addEventListener('click', () => {
        activeMemberIdx = idx;
        renderMembers();
      });
      tabs.appendChild(btn);
    });

    const cur = DATA.members[activeMemberIdx];
    clear(header);

    const card = el('div', 'member-header-card');
    const left = el('div');
    left.style.flex = '1 1 460px';
    left.appendChild(el('h3', '', `${cur.name} · ${cur.mssv}`));
    const sub = el('div', 'card-body');
    sub.style.marginBottom = '10px';
    sub.textContent = `${cur.role} · ${cur.email}`;
    left.appendChild(sub);

    const pitch = el('p', 'card-body');
    pitch.style.color = 'var(--ink)';
    pitch.style.marginBottom = '12px';
    pitch.textContent = cur.pitch;
    left.appendChild(pitch);

    const ul = el('ul', 'clean-list');
    cur.mustKnow.forEach((line) => ul.appendChild(el('li', '', line)));
    left.appendChild(ul);

    const routeBar = el('div', 'tab-bar');
    routeBar.style.marginTop = '12px';
    routeBar.style.marginBottom = '0';
    cur.demoRoutes.forEach((rt) => routeBar.appendChild(el('span', 'tag', rt)));
    left.appendChild(routeBar);

    const right = el('div', 'member-stats');
    [
      { v: `${cur.commits.total}`, l: `Git Commits (${cur.commits.be}/${cur.commits.web}/${cur.commits.mobile})` },
      { v: cur.uniqueUcCount, l: 'UC trên backlog' },
      { v: cur.issueCount, l: 'Backlog Issues' },
      { v: cur.reviewCount, l: 'Issues Review chéo' },
    ].forEach((st) => {
      const b = el('div');
      b.appendChild(el('div', 'member-stat-val tabular', st.v));
      b.appendChild(el('div', 'member-stat-lbl', st.l));
      right.appendChild(b);
    });

    card.appendChild(left);
    card.appendChild(right);
    header.appendChild(card);

    const kw = (searchInput?.value || '').trim().toLowerCase();
    const iter = iterSelect?.value || 'ALL';
    const filtered = cur.ucs.filter((u) => {
      if (iter !== 'ALL' && u.iteration !== iter) return false;
      if (!kw) return true;
      return (
        u.uc.toLowerCase().includes(kw) ||
        u.title.toLowerCase().includes(kw) ||
        u.vi.toLowerCase().includes(kw) ||
        u.issues.join(' ').toLowerCase().includes(kw)
      );
    });

    clear(tbody);
    if (filtered.length === 0) {
      const tr = el('tr');
      const td = el('td', 'empty-state', 'Không tìm thấy Use Case nào khớp bộ lọc hiện tại.');
      td.colSpan = 5;
      tr.appendChild(td);
      tbody.appendChild(tr);
      return;
    }

    filtered.forEach((u) => {
      const tr = el('tr');
      const tdUc = el('td');
      tdUc.appendChild(el('span', 'tag tag-blue', u.uc));
      tr.appendChild(tdUc);

      const tdTitle = el('td');
      tdTitle.appendChild(el('strong', '', u.title));
      const desc = el('div', 'card-body');
      desc.style.fontSize = '13px';
      desc.style.marginTop = '2px';
      desc.textContent = u.vi;
      tdTitle.appendChild(desc);
      tr.appendChild(tdTitle);

      tr.appendChild(el('td', 'tabular', u.iteration));

      const tdPlat = el('td');
      u.platforms.forEach((p) => {
        const tg = el('span', 'tag', p);
        tg.style.marginRight = '4px';
        tg.style.marginBottom = '4px';
        tdPlat.appendChild(tg);
      });
      tr.appendChild(tdPlat);

      tr.appendChild(el('td', 'mono', u.issues.join(', ')));
      tbody.appendChild(tr);
    });
  };

  const renderStandards = () => {
    const root = document.getElementById('standardsGrid');
    if (!root) return;
    clear(root);
    DATA.standards.forEach((s) => {
      const card = el('article', 'card-flat');
      const head = el('div', 'card-title');
      head.appendChild(el('span', '', s.code));
      head.appendChild(el('span', 'tag', s.group));
      card.appendChild(head);
      card.appendChild(el('p', 'card-body', s.applied));
      root.appendChild(card);
    });
  };

  const renderQas = () => {
    const root = document.getElementById('qaList');
    const searchInput = document.getElementById('qaSearch');
    const topicSelect = document.getElementById('qaTopicFilter');
    if (!root) return;

    const kw = (searchInput?.value || '').trim().toLowerCase();
    const topic = topicSelect?.value || 'ALL';
    const filtered = DATA.qas.filter((item) => {
      if (topic !== 'ALL' && item.topic !== topic) return false;
      if (!kw) return true;
      const hay = `${item.q} ${item.a.join(' ')} ${item.proof} ${item.topic}`.toLowerCase();
      return hay.includes(kw);
    });

    clear(root);
    if (filtered.length === 0) {
      root.appendChild(el('div', 'empty-state', 'Không có câu hỏi nào khớp từ khóa tìm kiếm.'));
      return;
    }

    filtered.forEach((item, idx) => {
      const row = el('div', `qa-item${idx === 0 ? ' is-open' : ''}`);
      const btn = el('button', 'qa-trigger');
      btn.type = 'button';
      btn.setAttribute('aria-expanded', String(idx === 0));

      const left = el('div');
      const badge = el('span', 'tag', item.topic);
      badge.style.marginBottom = '6px';
      left.appendChild(badge);
      left.appendChild(el('div', 'qa-q', item.q));
      btn.appendChild(left);
      btn.appendChild(createChevronSvg());

      const panel = el('div', 'qa-panel');
      const ans = el('div', 'qa-answer');
      item.a.forEach((para) => ans.appendChild(el('p', '', para)));
      ans.appendChild(el('div', 'qa-proof', item.proof));
      panel.appendChild(ans);

      btn.addEventListener('click', () => {
        const open = row.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });

      row.appendChild(btn);
      row.appendChild(panel);
      root.appendChild(row);
    });
  };

  const initEvents = () => {
    const ctrl = new AbortController();
    const { signal } = ctrl;

    document.getElementById('ucSearch')?.addEventListener('input', renderMembers, { signal });
    document.getElementById('ucIterFilter')?.addEventListener('change', renderMembers, { signal });
    document.getElementById('qaSearch')?.addEventListener('input', renderQas, { signal });
    document.getElementById('qaTopicFilter')?.addEventListener('change', renderQas, { signal });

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

    const navLinks = Array.from(document.querySelectorAll('.sidebar-link, .topbar-link'));
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if ('IntersectionObserver' in window && sections.length > 0) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === id));
        });
      }, { rootMargin: '-20% 0px -65% 0px' });
      sections.forEach((s) => obs.observe(s));
    }

    window.addEventListener('beforeunload', () => ctrl.abort(), { once: true });
  };

  renderKpis('kpiBand', DATA.kpis);
  renderKpis('testKpiBand', DATA.testKpis);
  renderArchitecture();
  renderBenchmarksAndScope();
  renderMainFlow();
  renderStateChain('aptStateChain', DATA.aptStates);
  renderStateChain('sampleStateChain', DATA.sampleStates);
  renderBranches();
  renderRoles();
  renderTeamSummary();
  renderMembers();
  renderStandards();
  renderQas();
  initEvents();
})();
