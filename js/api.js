(function(){
  if(!window.supabase || !window.SUPABASE_URL || !window.SUPABASE_KEY){
    console.error("Supabase SDK ou config.js não carregados.");
    return;
  }
  const sb = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_KEY);

  const mapClientFromDB = r => ({
    id: Number(r.id),
    nome: r.nome || "",
    cpf: r.cpf || "",
    rg: r.rg || "",
    nasc: r.nasc || "",
    tel: r.tel || "",
    email: r.email || "",
    cep: r.cep || "",
    end: r.endereco || "",
    numero: r.numero || "",
    bairro: r.bairro || "",
    cidade: r.cidade || "",
    menor: !!r.menor,
    responsavel: r.responsavel || ""
  });

  const mapClientToDB = c => ({
    nome: (c.nome || "").trim(),
    cpf: (c.cpf || "").trim(),
    rg: (c.rg || "").trim(),
    nasc: c.nasc ? c.nasc : null,
    tel: (c.tel || "").trim(),
    email: (c.email || "").trim(),
    cep: (c.cep || "").trim(),
    endereco: (c.end || "").trim(),
    numero: (c.numero || "").trim(),
    bairro: (c.bairro || "").trim(),
    cidade: (c.cidade || "").trim(),
    menor: !!c.menor,
    responsavel: c.menor ? (c.responsavel || "").trim() : ""
  });

  const mapAdjFromDB = a => ({
    id: Number(a.id),
    d: a.data,
    tipo: a.tipo,
    onde: a.onde,
    desc: a.descr || "",
    custo: a.custo != null ? Number(a.custo) : null,
    rid: a.rental_id ? Number(a.rental_id) : null
  });

  const mapStockFromDB = (s, allAdjs) => ({
    id: String(s.id),
    cod: s.cod != null ? Number(s.cod) : null,
    linha: s.linha || "Adulto",
    cat: s.cat,
    modelo: s.modelo || "",
    tam: s.tam,
    cor: s.cor,
    est: s.est || "Liso",
    hex: s.hex || "#c9a24d",
    preco: Number(s.preco),
    qty: Number(s.qty),
    forn: s.forn || "",
    nome: (s.cat + (s.modelo ? " " + s.modelo : "")).trim(),
    hist: allAdjs.filter(a => Number(a.stock_id) === Number(s.id)).map(mapAdjFromDB)
  });

  const mapRentalFromDB = (r, allItems, allPays) => ({
    id: Number(r.id),
    cid: Number(r.client_id),
    evento: r.evento,
    retirada: r.retirada,
    retHora: r.ret_hora || "",
    devolucao: r.devolucao,
    devHora: r.dev_hora || "",
    criada: r.criada,
    criadaHora: r.criada_hora || "",
    itens: allItems.filter(i => Number(i.rental_id) === Number(r.id)).map(i => String(i.stock_id)),
    base: Number(r.base || 0),
    total: Number(r.total || 0),
    pago: Number(r.pago || 0),
    pagto: r.pagto || "",
    pgs: allPays.filter(p => Number(p.rental_id) === Number(r.id)).map(p => ({
      id: Number(p.id),
      m: p.metodo,
      v: String(p.valor),
      d: p.data,
      n: Number(p.parcelas || 1)
    })),
    pgsPlan: Array.isArray(r.pgs_plan) ? r.pgs_plan : [],
    assin: !!r.assin,
    st: r.st,
    cancel: (r.cancel_info && Object.keys(r.cancel_info).length) ? r.cancel_info : null,
    aj: r.aj || {},
    ajHist: Array.isArray(r.aj_hist) ? r.aj_hist : [],
    editHist: Array.isArray(r.edit_hist) ? r.edit_hist : [],
    suitLinks: Array.isArray(r.suit_links) ? r.suit_links : [],
    itensSnap: Array.isArray(r.itens_snap) ? r.itens_snap : [],
    chk: r.chk && Object.keys(r.chk).length ? r.chk : undefined,
    prodTasks: (r.prod_tasks && typeof r.prod_tasks === "object" && !Array.isArray(r.prod_tasks)) ? r.prod_tasks : {},
    atend: r.attendant_nome || "",
    atendId: r.attendant_id ? String(r.attendant_id) : "",
    atendTs: r.attended_at || ""
  });

  const mapReqFromDB = r => ({
    id: Number(r.id),
    kind: r.kind || "solicitacao",
    quem: r.client_id ? Number(r.client_id) : 0,
    rid: r.rental_id ? Number(r.rental_id) : null,
    cat: r.cat,
    desc: r.descr,
    qtd: Number(r.qtd || 1),
    obs: r.obs || "",
    prazo: r.prazo || "",
    urgente: !!r.urgente,
    st: r.st === "Solicitado" ? "Encomendado" : r.st === "Chegou" ? "Solicitação concluída" : r.st,
    em: r.em
  });

  const mapPontoFromDB = p => ({
    id: Number(p.id),
    atdId: p.attendant_id ? String(p.attendant_id) : "",
    atdNome: p.attendant_nome,
    d: p.data,
    hora: p.hora,
    ts: p.created_at,
    tipo: p.tipo,
    manual: !!p.manual
  });

  const mapBankFromDB = b => ({
    id: Number(b.id),
    atdId: b.attendant_id ? String(b.attendant_id) : "",
    atdNome: b.attendant_nome,
    d: b.data,
    min: Number(b.minutos || 0),
    tipo: b.tipo,
    obs: b.obs || "",
    ts: b.created_at
  });

  const mapNotifFromDB = n => ({
    id: Number(n.id),
    tipo: n.tipo,
    titulo: n.titulo,
    detalhe: n.detalhe || "",
    autor: n.autor || "",
    refId: n.ref_id ? Number(n.ref_id) : null,
    ts: n.created_at
  });

  function ptErr(err){
    const raw = String((err && err.message) || err || "");
    const m = raw.toLowerCase();
    let pt = raw;
    if(m.includes("failed to fetch") || m.includes("networkerror") || m.includes("load failed"))
      pt = "Sem conexão com a internet. Verifique sua rede e tente novamente.";
    else if(m.includes("invalid login credentials"))
      pt = "E-mail ou senha incorretos.";
    else if(m.includes("email not confirmed"))
      pt = "Este e-mail ainda não foi confirmado.";
    else if(m.includes("new password should be different") || m.includes("same_password"))
      pt = "A nova senha precisa ser diferente da senha atual.";
    else if(m.includes("password should be at least"))
      pt = "A nova senha precisa ter pelo menos 6 caracteres.";
    else if(m.includes("jwt expired") || m.includes("session missing") || m.includes("not authenticated"))
      pt = "Sua sessão expirou. Saia e entre novamente no sistema.";
    else if(m.includes("stock_cod_key") || (m.includes("duplicate key") && m.includes("cod")))
      pt = "Esse código de peça já existe no estoque.";
    else if(m.includes("duplicate key") && m.includes("attendants"))
      pt = "Já existe uma atendente cadastrada com esse nome.";
    else if(m.includes("duplicate key"))
      pt = "Esse registro já está cadastrado no banco de dados.";
    else if(m.includes("violates foreign key constraint") || m.includes("still referenced"))
      pt = "Não é possível excluir porque existem registros ligados a este item.";
    else if(m.includes("violates row-level security") || m.includes("permission denied"))
      pt = "Você não tem permissão para realizar esta ação.";
    else if(m.includes("invalid input syntax"))
      pt = "Formato de data, horário ou número inválido.";
    else if(m.includes("could not find the") && m.includes("column"))
      pt = "Estrutura do banco desatualizada (" + raw + ").";
    else if(/\b(error|invalid|violates|failed|cannot|could not|column|relation|syntax|permission|timeout|unexpected|fetch|unable)\b/i.test(raw))
      pt = "Não foi possível concluir a operação no servidor (" + raw + ").";
    console.warn("[May Ternos · Banco]", pt);
    return new Error(pt);
  }

  async function must(promise){
    const res = await promise;
    if(res.error) throw ptErr(res.error);
    return res.data;
  }

  window.API = {
    sb,
    ptErr,
    async getSession(){
      const { data, error } = await sb.auth.getSession();
      if(error) throw ptErr(error);
      return data.session;
    },
    async signIn(email, password){
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if(error) throw ptErr(error);
      return data.session;
    },
    async signOut(){
      const { error } = await sb.auth.signOut();
      if(error) throw ptErr(error);
    },
    async updateCredentials(currentEmail, currentPassword, newEmail, newPassword){
      const { error: e1 } = await sb.auth.signInWithPassword({ email: currentEmail, password: currentPassword });
      if(e1) throw new Error("Senha atual incorreta.");
      const upd = {};
      if(newEmail && newEmail !== currentEmail) upd.email = newEmail;
      if(newPassword) upd.password = newPassword;
      if(!Object.keys(upd).length) return { emailChanged: false };
      const { error: e2 } = await sb.auth.updateUser(upd);
      if(e2) throw ptErr(e2);
      return { emailChanged: !!upd.email };
    },

    async loadAll(){
      const [
        isAdmin,
        admDefault,
        clients,
        stock,
        adjs,
        rentals,
        items,
        pays,
        reqs,
        atds,
        ponto,
        hourBank,
        signRow,
        tplRow,
        msgRow,
        notifs
      ] = await Promise.all([
        must(sb.rpc("is_admin")),
        must(sb.rpc("admin_pin_is_default")),
        must(sb.from("clients").select("*").order("nome")),
        must(sb.from("stock").select("*").order("cod")),
        must(sb.from("stock_adjustments").select("*").order("data", { ascending: false }).order("id", { ascending: false })),
        must(sb.from("rentals").select("*").order("id", { ascending: false })),
        must(sb.from("rental_items").select("*")),
        must(sb.from("payments").select("*").order("data").order("id")),
        must(sb.from("requests").select("*").order("id", { ascending: false })),
        must(sb.rpc("list_attendants")),
        must(sb.from("time_entries").select("*").order("data", { ascending: false }).order("hora", { ascending: false })),
        must(sb.from("hour_bank_adjustments").select("*").order("data", { ascending: false }).order("id", { ascending: false })),
        must(sb.from("app_settings").select("valor").eq("chave", "contract_sign").maybeSingle()),
        must(sb.from("app_settings").select("valor").eq("chave", "contract_template").maybeSingle()),
        must(sb.from("app_settings").select("valor").eq("chave", "whatsapp_templates").maybeSingle()),
        must(sb.from("activity_logs").select("*").order("created_at", { ascending: false }).limit(80))
      ]);

      return {
        isAdmin: !!isAdmin,
        admDefault: !!admDefault,
        clients: clients.map(mapClientFromDB),
        stock: stock.map(s => mapStockFromDB(s, adjs)),
        rentals: rentals.map(r => mapRentalFromDB(r, items, pays)),
        requests: reqs.map(mapReqFromDB),
        attendants: (atds || []).map(a => ({ id: String(a.id), nome: a.nome })),
        ponto: ponto.map(mapPontoFromDB),
        hourBank: (hourBank || []).map(mapBankFromDB),
        sign: (signRow && signRow.valor && signRow.valor.rotulo) ? signRow.valor : { rotulo: "MAY TERNOS · Atendente" },
        contractTpl: (tplRow && tplRow.valor) ? tplRow.valor : null,
        msgTpl: (msgRow && msgRow.valor) ? msgRow.valor : null,
        notifs: (notifs || []).map(mapNotifFromDB)
      };
    },

    async createClient(c){
      const row = await must(sb.from("clients").insert(mapClientToDB(c)).select().single());
      return mapClientFromDB(row);
    },
    async updateClient(id, c){
      const row = await must(sb.from("clients").update(mapClientToDB(c)).eq("id", Number(id)).select().single());
      return mapClientFromDB(row);
    },
    async deleteClient(id){
      await must(sb.from("clients").delete().eq("id", Number(id)));
    },

    async createStock(s){
      const row = await must(sb.from("stock").insert({
        cod: (s.cod !== "" && s.cod != null) ? Number(s.cod) : null,
        linha: s.linha || "Adulto",
        cat: s.cat,
        modelo: s.modelo || "",
        tam: s.tam,
        cor: s.cor,
        est: s.est || "Liso",
        hex: s.hex || "#c9a24d",
        preco: Number(s.preco),
        qty: Number(s.qty),
        forn: s.forn || ""
      }).select().single());
      return mapStockFromDB(row, []);
    },
    async updateStock(id, s, currentHist){
      const row = await must(sb.from("stock").update({
        cod: (s.cod !== "" && s.cod != null) ? Number(s.cod) : null,
        linha: s.linha || "Adulto",
        cat: s.cat,
        modelo: s.modelo || "",
        tam: s.tam,
        cor: s.cor,
        est: s.est || "Liso",
        hex: s.hex || "#c9a24d",
        preco: Number(s.preco),
        qty: Number(s.qty),
        forn: s.forn || ""
      }).eq("id", Number(id)).select().single());
      const mapped = mapStockFromDB(row, []);
      mapped.hist = currentHist || [];
      return mapped;
    },
    async deleteStock(id){
      await must(sb.rpc("force_delete_stock", { p_stock_id: Number(id) }));
    },
    async cleanupTempStock(rentalId){
      return (await must(sb.rpc("cleanup_temp_stock_on_return", { p_rental_id: Number(rentalId) }))) || [];
    },

    async addStockAdj(stockId, a){
      const row = await must(sb.from("stock_adjustments").insert({
        stock_id: Number(stockId),
        rental_id: a.rid ? Number(a.rid) : null,
        data: a.d,
        tipo: a.tipo,
        onde: a.onde,
        descr: a.desc || "",
        custo: a.custo != null ? Number(a.custo) : null
      }).select().single());
      return mapAdjFromDB(row);
    },
    async deleteStockAdj(id){
      await must(sb.from("stock_adjustments").delete().eq("id", Number(id)));
    },

    async saveRental(editId, dados, pgsList, adjDesc, adjStockId, adjDate){
      const payload = {
        client_id: Number(dados.cid),
        evento: dados.evento,
        retirada: dados.retirada,
        ret_hora: dados.retHora || "",
        devolucao: dados.devolucao,
        dev_hora: dados.devHora || "",
        criada: dados.criada,
        criada_hora: dados.criadaHora || "",
        base: Number(dados.base),
        total: Number(dados.total),
        aj: dados.aj || {},
        aj_hist: dados.ajHist || [],
        edit_hist: dados.editHist || [],
        suit_links: Array.isArray(dados.suitLinks) ? dados.suitLinks : [],
        itens_snap: Array.isArray(dados.itensSnap) ? dados.itensSnap : [],
        pgs_plan: Array.isArray(dados.pgsPlan) ? dados.pgsPlan : [],
        attendant_id: dados.atendId ? Number(dados.atendId) : null,
        attendant_nome: dados.atend || "",
        attended_at: dados.atendTs || null
      };
      let rRow;
      if(editId){
        rRow = await must(sb.from("rentals").update(payload).eq("id", Number(editId)).select().single());
        await must(sb.from("rental_items").delete().eq("rental_id", rRow.id));
        await must(sb.from("payments").delete().eq("rental_id", rRow.id));
        await must(sb.from("stock_adjustments").delete().eq("rental_id", rRow.id));
      }else{
        payload.st = "prep";
        payload.assin = false;
        rRow = await must(sb.from("rentals").insert(payload).select().single());
      }

      if(dados.itens.length){
        await must(sb.from("rental_items").insert(dados.itens.map(sid => ({
          rental_id: rRow.id,
          stock_id: Number(sid)
        }))));
      }
      if(pgsList.length){
        await must(sb.from("payments").insert(pgsList.map(p => ({
          rental_id: rRow.id,
          metodo: p.m,
          valor: Number(p.v),
          data: p.d,
          parcelas: Number(p.n || 1)
        }))));
      }
      if(adjDesc && adjStockId){
        await must(sb.from("stock_adjustments").insert({
          stock_id: Number(adjStockId),
          rental_id: rRow.id,
          data: adjDate,
          tipo: "Ajuste da locação",
          onde: "Interno",
          descr: adjDesc,
          custo: null
        }));
      }

      const [freshR, items, pays, adjs] = await Promise.all([
        must(sb.from("rentals").select("*").eq("id", rRow.id).single()),
        must(sb.from("rental_items").select("*").eq("rental_id", rRow.id)),
        must(sb.from("payments").select("*").eq("rental_id", rRow.id).order("data").order("id")),
        must(sb.from("stock_adjustments").select("*").order("data", { ascending: false }).order("id", { ascending: false }))
      ]);

      return {
        rental: mapRentalFromDB(freshR, items, pays),
        allAdjs: adjs
      };
    },
    async cancelRental(id, cancelInfo, editHist){
      const upd = { st: "cancelado", cancel_info: cancelInfo || {} };
      if(editHist) upd.edit_hist = editHist;
      await must(sb.from("rentals").update(upd).eq("id", Number(id)));
      await must(sb.from("stock_adjustments").delete().eq("rental_id", Number(id)));
    },
    async updateRentalStatus(id, st, editHist, prodTasks){
      const upd = { st };
      if(editHist) upd.edit_hist = editHist;
      if(prodTasks !== undefined) upd.prod_tasks = prodTasks || {};
      await must(sb.from("rentals").update(upd).eq("id", Number(id)));
    },
    async updateRentalChk(id, chk, st, editHist, prodTasks){
      const upd = { chk: chk || {} };
      if(st) upd.st = st;
      if(editHist) upd.edit_hist = editHist;
      if(prodTasks !== undefined) upd.prod_tasks = prodTasks || {};
      await must(sb.from("rentals").update(upd).eq("id", Number(id)));
    },
    async updateRentalProdTasks(id, prodTasks, editHist){
      const upd = { prod_tasks: prodTasks || {} };
      if(editHist) upd.edit_hist = editHist;
      await must(sb.from("rentals").update(upd).eq("id", Number(id)));
    },
    async addPayment(rentalId, p, editHist, pgsPlan){
      await must(sb.from("payments").insert({
        rental_id: Number(rentalId),
        metodo: p.m,
        valor: Number(p.v),
        data: p.d,
        parcelas: Number(p.n || 1)
      }));
      const rUpd = {};
      if(editHist) rUpd.edit_hist = editHist;
      if(pgsPlan !== undefined) rUpd.pgs_plan = pgsPlan;
      if(Object.keys(rUpd).length){
        await must(sb.from("rentals").update(rUpd).eq("id", Number(rentalId)));
      }
      const [freshR, items, pays] = await Promise.all([
        must(sb.from("rentals").select("*").eq("id", Number(rentalId)).single()),
        must(sb.from("rental_items").select("*").eq("rental_id", Number(rentalId))),
        must(sb.from("payments").select("*").eq("rental_id", Number(rentalId)).order("data").order("id"))
      ]);
      return mapRentalFromDB(freshR, items, pays);
    },
    async deleteRental(id){
      await must(sb.from("requests").update({ rental_id: null }).eq("rental_id", Number(id)));
      await must(sb.from("stock_adjustments").delete().eq("rental_id", Number(id)));
      await must(sb.from("rentals").delete().eq("id", Number(id)));
    },

    async createRequest(req){
      const row = await must(sb.from("requests").insert({
        kind: req.kind || "solicitacao",
        client_id: req.quem ? Number(req.quem) : null,
        rental_id: req.rid ? Number(req.rid) : null,
        cat: req.cat,
        descr: req.desc,
        qtd: Number(req.qtd),
        obs: req.obs || "",
        prazo: req.prazo ? req.prazo : null,
        urgente: !!req.urgente,
        st: req.st || "Pendente",
        em: req.em
      }).select().single());
      return mapReqFromDB(row);
    },
    async listRequests(){
      const rows = await must(sb.from("requests").select("*").order("id", { ascending: false }));
      return rows.map(mapReqFromDB);
    },
    async updateRequestStatus(id, st){
      await must(sb.from("requests").update({ st }).eq("id", Number(id)));
    },
    async linkRequestRental(id, rentalId){
      await must(sb.from("requests").update({ rental_id: Number(rentalId) }).eq("id", Number(id)));
    },
    async deleteRequest(id){
      await must(sb.from("requests").delete().eq("id", Number(id)));
      try{ await sb.from("activity_logs").delete().eq("tipo", "solicitacao").eq("ref_id", Number(id)); }catch(_){}
    },

    async verifyAttendantPin(id, pin){
      return !!(await must(sb.rpc("verify_attendant_pin", { p_id: Number(id), p_pin: pin })));
    },
    async createAttendant(nome, pin){
      const id = await must(sb.rpc("create_attendant", { p_nome: nome, p_pin: pin }));
      return { id: String(id), nome: nome.trim() };
    },
    async setAttendantPin(id, pin){
      await must(sb.rpc("set_attendant_pin", { p_id: Number(id), p_pin: pin }));
    },
    async deleteAttendant(id){
      await must(sb.rpc("delete_attendant", { p_id: Number(id) }));
    },

    async verifyAdminPin(pin){
      return !!(await must(sb.rpc("verify_admin_pin", { p_pin: pin })));
    },
    async setAdminPin(oldPin, newPin){
      await must(sb.rpc("set_admin_pin", { p_old_pin: oldPin, p_new_pin: newPin }));
    },

    async listPonto(){
      const rows = await must(sb.from("time_entries").select("*").order("data", { ascending: false }).order("hora", { ascending: false }));
      return rows.map(mapPontoFromDB);
    },
    async punchClock(attendantId, pin, data, hora, tipo){
      const row = await must(sb.rpc("punch_clock", {
        p_attendant_id: Number(attendantId),
        p_pin: pin,
        p_data: data,
        p_hora: hora,
        p_tipo: tipo
      }));
      return mapPontoFromDB(row);
    },
    async addManualPonto(attendantId, attendantNome, data, hora, tipo){
      const row = await must(sb.from("time_entries").insert({
        attendant_id: Number(attendantId),
        attendant_nome: attendantNome,
        data,
        hora,
        tipo,
        manual: true
      }).select().single());
      return mapPontoFromDB(row);
    },
    async updatePonto(id, data, hora){
      const row = await must(sb.from("time_entries").update({
        data,
        hora,
        manual: true
      }).eq("id", Number(id)).select().single());
      return mapPontoFromDB(row);
    },
    async deletePonto(id){
      await must(sb.from("time_entries").delete().eq("id", Number(id)));
    },
    async addHourBank(item){
      const row = await must(sb.from("hour_bank_adjustments").insert({
        attendant_id: item.atdId ? Number(item.atdId) : null,
        attendant_nome: item.atdNome,
        data: item.d,
        minutos: Number(item.min),
        tipo: item.tipo,
        obs: item.obs || ""
      }).select().single());
      return mapBankFromDB(row);
    },
    async deleteHourBank(id){
      await must(sb.from("hour_bank_adjustments").delete().eq("id", Number(id)));
    },
    async saveSign(sign){
      await must(sb.from("app_settings").upsert({
        chave: "contract_sign",
        valor: sign,
        updated_at: new Date().toISOString()
      }));
    },
    async saveContractTpl(tpl){
      await must(sb.from("app_settings").upsert({
        chave: "contract_template",
        valor: tpl,
        updated_at: new Date().toISOString()
      }));
    },
    async saveMsgTpl(tpl){
      await must(sb.from("app_settings").upsert({
        chave: "whatsapp_templates",
        valor: tpl,
        updated_at: new Date().toISOString()
      }));
    },
    async listNotifs(){
      const rows = await must(sb.from("activity_logs").select("*").order("created_at", { ascending: false }).limit(80));
      return rows.map(mapNotifFromDB);
    },
    async logNotif(n){
      try{
        const row = await must(sb.from("activity_logs").insert({
          tipo: n.tipo,
          titulo: n.titulo,
          detalhe: n.detalhe || "",
          autor: n.autor || "",
          ref_id: n.refId ? Number(n.refId) : null
        }).select().single());
        return mapNotifFromDB(row);
      }catch(e){
        console.warn("[Notificação]", e);
        return null;
      }
    }
  };
})();