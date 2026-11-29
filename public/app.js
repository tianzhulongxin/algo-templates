

const API = "/templates";
const $ = (sel) => document.querySelector(sel);

let list = [];
let current = null;//当前打开详情的模板
function escapeHtml(s){
    return String(s ?? "")
        .replaceAll("&","&amp;")
        .replaceAll("<","&lt;")
        .replaceAll(">","&gt;")
        .replaceAll('"',"&quot;");
}

async function load() {
    const keyword = $("#keyword").value.trim();
    const category = $("#category").value;
    const params = new URLSearchParams();
    if(category) params.set("category",category);
    if(keyword) params.set("keyword",keyword);
    const res = await fetch(`${API}?${params}`);
    list = await res.json();
    render();
}
function render(){
    const ul = $("#list");
    ul.innerHTML = "";
    $("#empty").classList.toggle("hidden",list.length !== 0);
    for(const t of list){
        const li = document.createElement("li");
        li.className = "card";
        li.innerHTML = `
        <div class = "card-main">
            <div class="card-title">${escapeHtml(t.title)}</div>
            <div class="card-desc">${escapeHtml(t.description || " ")}</div>
        </div>
        <div class="card-side">
            <span class = "badge">${escapeHtml(t.category)}</span>
            <span class = "tags">${escapeHtml(t.tags || "")}</span>
        </div>    
        `;
        li.addEventListener("click",()=>showDetail(t.id));
        ul.appendChild(li);
    }
}
async function showDetail(id) {
    const res = await fetch(`${API}/${id}`);
    current = await res.json();
    $("#detailTitle").textContent = current.title;
    $("#detailMeta").textContent = `${current.category}·${current.tags || "无标签"}·${current.description || ""}`;
    $("#detailCode").textContent = current.content;
    $("#detailModal").classList.remove("hidden");
}
function closeDetail(){
    $("#detailModal").classList.add("hidden");
}
function openForm(t){
    $("#formTitle").textContent = t ? "编辑模板":"新建模板";
    $("#f-id").value = t ? t.id:"";
    $("#f-title").value = t ? t.title:"";
    $("#f-category").value = t ? t.category:"其他";
    $("#f-tags").value = t ? (t.tags||""):"";
    $("#f-description").value = t ? (t.description||""):"";
    $("#formModal").classList.remove("hidden");
    $("#f-content").value = t ? t.content:"";
}
function closeForm(){
    $("#formModal").classList.add("hidden");
}
async function submitForm(e) {
    e.preventDefault();
    const id = $("#f-id").value;
    const payload = {
        title:$("#f-title").value.trim(),
        category:$("#f-category").value,
        tags:$("#f-tags").value.trim(),
        description:$("#f-description").value.trim(),
        content:$("#f-content").value,
    };
    const url = id ? `${API}/${id}` : API;
    const res = await fetch(url ,{method:id ? "PATCH":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
    if(!res.ok){
        const err = await res.json();
        alert("保存失败: "+JSON.stringify(err.message));
        return;
    }
    closeForm();
    load();
}
async function deleteTemplate() {
    if(!current) return;
    if(!confirm(`确定删除「${current.title}」吗?`)) return;
    await fetch(`${API}/${current.id}`,{method:"DELETE"});
    closeDetail();
    load();
}
async function copyCode() {
    if(!current) return;
    const btn = $("#copyBtn");
    const text = current.content;
    try{
        await navigator.clipboard.writeText(text);
       
    }catch(e){
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
    }
    btn.textContent = "已复制 ✓";
    setTimeout(()=>(btn.textContent = "复制代码"),1500);
}

// 事件绑定
$("#addBtn").addEventListener("click",()=> openForm(null));
$("#closeDetail").addEventListener("click",closeDetail);
$("#detailModal").addEventListener("click",(e)=> {if(e.target.id==="detailModal") closeDetail()});
$("#copyBtn").addEventListener("click",copyCode);
$("#editBtn").addEventListener("click",()=> {closeDetail();openForm(current);});
$("#deleteBtn").addEventListener("click",deleteTemplate);
$("#cancelForm").addEventListener("click",closeForm);
$("#form").addEventListener("submit",submitForm);

//搜索框防抖

let timer;
$("#keyword").addEventListener("input",()=> {clearTimeout(timer);timer = setTimeout(load,300)});
$("#category").addEventListener("change",load);
load();