// --- CÉREBRO DO SISTEMA (js/app.js) --- V7.2 (Limpo, Modular e Corrigido)

const { useState, useEffect, useRef, useMemo } = React;

// 1. CONFIGURAÇÃO FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyDvyogaIlFQwrLARo9S4aJylT1N70-lhYs",
  authDomain: "retiblocos-app.firebaseapp.com",
  projectId: "retiblocos-app",
  storageBucket: "retiblocos-app.firebasestorage.app", 
  messagingSenderId: "509287186524",
  appId: "1:509287186524:web:2ecd4802f66536bf7ea699"
};

if (typeof firebase !== 'undefined' && !firebase.apps.length) firebase.initializeApp(firebaseConfig);

window.auth = firebase ? firebase.auth() : null;
window.db = firebase ? firebase.firestore() : null;
const storage = (firebase && typeof firebase.storage === 'function') ? firebase.storage() : null;
const appId = 'retiblocos-v1';

// 2. ÍCONES GLOBAIS
const Icon = ({ path, size = 18, className = "" }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>{path}</svg>;

window.Icons = {
    ArrowLeft: (props) => <Icon {...props} path={<><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></>} />,
    Save: (props) => <Icon {...props} path={<><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></>} />,
    Trash: (props) => <Icon {...props} path={<><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></>} />,
    Plus: (props) => <Icon {...props} path={<><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>} />,
    Check: (props) => <Icon {...props} path={<><polyline points="20 6 9 17 4 12"/></>} />,
    Refresh: (props) => <Icon {...props} path={<><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></>} />,
    Pen: (props) => <Icon {...props} path={<><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></>} />,
    Share: (props) => <Icon {...props} path={<><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></>} />,
    Skip: (props) => <Icon {...props} path={<><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></>} />,
    Box: (props) => <Icon {...props} path={<><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></>} />,
    Cloud: (props) => <Icon {...props} path={<><path d="M17.5 19c0-3.037-2.463-5.5-5.5-5.5S6.5 15.963 6.5 19"/><path d="M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.29"/></>} />,
    Search: (props) => <Icon {...props} path={<><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>} />,
    Home: (props) => <Icon {...props} path={<><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>} />,
    Clock: (props) => <Icon {...props} path={<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>} />,
    Calendar: (props) => <Icon {...props} path={<><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></>} />,
    ChevronLeft: (props) => <Icon {...props} path={<><path d="m15 18-6-6 6-6"/></>} />,
    ChevronRight: (props) => <Icon {...props} path={<><path d="m9 18 6-6-6-6"/></>} />,
    Alert: (props) => <Icon {...props} path={<><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>} />,
    Eye: (props) => <Icon {...props} path={<><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></>} />,
    Printer: (props) => <Icon {...props} path={<><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></>} />,
    Spinner: (props) => <Icon {...props} className="animate-spin" path={<><path d="M21 12a9 9 0 1 1-6.219-8.56"/></>} />,
    Warning: (props) => <Icon {...props} path={<><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></>} />,
    Layers: (props) => <Icon {...props} path={<><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>} />,
    Money: (props) => <Icon {...props} path={<><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></>} />,
    Download: (props) => <Icon {...props} path={<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>} />
};

// 3. CONSTANTES DO SISTEMA
window.AppConstants = {
    SAAM_BRANCHES: [ 
        "SAAM Towage Brasil S.A. - Matriz (RJ)", "SAAM Towage Brasil S.A. - Santos", "SAAM Towage Brasil S.A. - Rio Grande", 
        "SAAM Towage Brasil S.A. - Sepetiba", "SAAM Towage Brasil S.A. - Suape", "SAAM Towage Brasil S.A. - Salvador", 
        "SAAM Towage Brasil S.A. - Vitória", "SAAM Towage Brasil S.A. - Navegantes", "SAAM Towage Brasil S.A. - São Francisco do Sul", 
        "SAAM Towage Brasil S.A. - Paranaguá", "SAAM Towage Brasil S.A. - Santana", "SAAM Towage Brasil S.A. - Vila do Conde & Barcarena",
        "SAAM Towage Brasil S.A. - Belém", "SAAM Towage Brasil S.A. - São Luís-PDM", "SAAM Towage Brasil S.A. - Itaqui & Alumar",
        "SAAM Towage Brasil S.A. - Pecém", "SAAM Towage Brasil S.A. - Macuripe (Fortaleza)"
    ],
    MAINTENANCE_TYPES: [ "Preventiva", "Corretiva", "Revisão 1.000h", "Revisão 2.000h", "Top Overhaul", "Major Overhaul", "Inspeção", "Outros" ],
    ENGINE_POSITIONS: [ { id: 'bb', label: 'Bombordo', short: 'BB' }, { id: 'be', label: 'Boreste', short: 'BE' }, { id: 'vante', label: 'Vante', short: 'Vante' }, { id: 're', label: 'Ré', short: 'Ré' } ],
    PART_SOURCES: ["Retiblocos", "Cliente"],
    MAX_PHOTOS: 12,
    BILLING_STAGES: [
        { id: 'pending',  label: 'Pendente',        short: 'Pend.' },
        { id: 'quoting',  label: 'Em Orçamento',    short: 'Orç.'  },
        { id: 'sent',     label: 'Enviado p/ SAAM', short: 'Env.'  },
        { id: 'billed',   label: 'Faturado',        short: 'Fat.'  },
    ]
};

const dataURLtoBlob = (dataurl) => {
    let arr = dataurl.split(','), mime = arr[0].match(/:(.*?);/)[1], bstr = atob(arr[1]), n = bstr.length, u8arr = new Uint8Array(n);
    while(n--){ u8arr[n] = bstr.charCodeAt(n); }
    return new Blob([u8arr], {type:mime});
};

const compressImage = (file, quality = 0.6, maxWidth = 800) => {
    return new Promise((resolve) => {
        const reader = new FileReader(); reader.readAsDataURL(file);
        reader.onload = (event) => {
            const img = new Image(); img.src = event.target.result;
            img.onload = () => {
                const elem = document.createElement('canvas');
                let width = img.width, height = img.height;
                if (width > maxWidth) { height *= maxWidth / width; width = maxWidth; }
                elem.width = width; elem.height = height;
                const ctx = elem.getContext('2d'); ctx.drawImage(img, 0, 0, width, height);
                resolve(elem.toDataURL('image/jpeg', quality));
            };
        };
    });
};

const IntroAnimation = ({ onFinish }) => {
    useEffect(() => { const t = setTimeout(() => onFinish(), 2500); return () => clearTimeout(t); }, []);
    return <div className="intro-overlay"><div className="intro-logo-container"><div className="intro-rb">RB</div></div><h1 className="intro-text">Retiblocos</h1><p className="intro-sub">SISTEMA DE GESTÃO TÉCNICA</p></div>;
};

const SignaturePad = ({ title, onSave, onCancel, onSkip }) => {
    const canvasRef = useRef(null);
    const isDrawing = useRef(false);
    useEffect(() => {
        window.scrollTo(0, 0); document.body.style.overflow = 'hidden';
        const timer = setTimeout(() => {
            const canvas = canvasRef.current; if (!canvas) return;
            const ratio = Math.max(window.devicePixelRatio || 1, 1);
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width * ratio; canvas.height = rect.height * ratio;
            const ctx = canvas.getContext('2d'); ctx.scale(ratio, ratio);
            ctx.strokeStyle = '#000000'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        }, 300);
        return () => { document.body.style.overflow = 'auto'; clearTimeout(timer); };
    }, []);
    const getPos = (e) => { const r = canvasRef.current.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; return { x: t.clientX - r.left, y: t.clientY - r.top }; };
    const start = (e) => { if(e.cancelable) e.preventDefault(); isDrawing.current = true; const {x,y} = getPos(e); const ctx = canvasRef.current.getContext('2d'); ctx.beginPath(); ctx.moveTo(x, y); };
    const move = (e) => { if(!isDrawing.current) return; if(e.cancelable) e.preventDefault(); const {x,y} = getPos(e); const ctx = canvasRef.current.getContext('2d'); ctx.lineTo(x, y); ctx.stroke(); };
    const stop = () => { isDrawing.current = false; };
    return (
        <div className="fixed inset-0 z-50 bg-slate-900 flex flex-col items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-xl overflow-hidden shadow-2xl flex flex-col h-[70vh]">
                <div className="bg-slate-100 p-4 border-b flex justify-between items-center shrink-0">
                    <h3 className="text-slate-800 font-bold text-lg">{title}</h3>
                    <button onClick={() => {const c=canvasRef.current;c.getContext('2d').clearRect(0,0,c.width,c.height);c.getContext('2d').beginPath();}} className="text-slate-500 hover:text-red-500 p-2"><window.Icons.Refresh /></button>
                </div>
                <div className="flex-1 bg-white relative w-full overflow-hidden cursor-crosshair touch-none">
                    <canvas ref={canvasRef} className="w-full h-full block touch-none" onMouseDown={start} onMouseMove={move} onMouseUp={stop} onMouseLeave={stop} onTouchStart={start} onTouchMove={move} onTouchEnd={stop} />
                    <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none text-slate-200 text-3xl font-black opacity-20 uppercase select-none">Assine Aqui</div>
                </div>
                <div className="bg-slate-50 p-4 border-t flex gap-3 shrink-0">
                    <button onClick={onCancel} className="flex-1 py-3 font-semibold text-slate-500 hover:bg-slate-200 rounded-lg">Voltar</button>
                    {onSkip && <button onClick={onSkip} className="flex-1 py-3 font-semibold text-orange-600 hover:bg-orange-50 rounded-lg flex items-center justify-center gap-1"><window.Icons.Skip size={16}/> Pular</button>}
                    <button onClick={() => onSave(canvasRef.current.toDataURL())} className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-lg">Confirmar</button>
                </div>
            </div>
        </div>
    );
};

// COMPONENTE PARA RENDERIZAR OS MÓDULOS EXTERNOS DE FORMA SEGURA
const SafeComponent = ({ name, props }) => {
    if (typeof window[name] === 'function') return React.createElement(window[name], props); 
    return (
        <div className="p-6 bg-slate-800 border border-red-500 rounded-xl text-center shadow-xl max-w-md mx-auto mt-10">
            <window.Icons.Warning size={40} className="text-red-500 mx-auto mb-3" />
            <h3 className="text-red-400 font-bold text-lg mb-2">Erro Crítico</h3>
            <p className="text-slate-300 text-sm">O módulo <code>{name}</code> não foi encontrado. Verifique se os arquivos JS estão carregados na ordem correta no HTML.</p>
        </div>
    );
};

// --- APP PRINCIPAL (O MAESTRO) ---
function App() {
    const [rawView, setRawView] = useState('loading'); 
    const [user, setUser] = useState(null);
    const [currentUserData, setCurrentUserData] = useState(null);
    const [reports, setReports] = useState([]);
    const [schedules, setSchedules] = useState([]);
    const [isSaving, setIsSaving] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [isPrinting, setIsPrinting] = useState(false);
    
    // --- ESTADO DE DIÁLOGO AVANÇADO ---
    const [dialog, setDialog] = useState({ isOpen: false, type: 'alert', title: '', message: '', buttons: [] });
    
    const closeDialog = () => setDialog(prev => ({ ...prev, isOpen: false }));
    const showAlert = (title, message) => setDialog({ isOpen: true, type: 'alert', title, message, buttons: [{ label: 'OK, Entendi', style: 'bg-blue-600 hover:bg-blue-500 text-white', onClick: closeDialog }] });
    const showConfirm = (title, message, onConfirm) => setDialog({ isOpen: true, type: 'confirm', title, message, buttons: [{ label: 'Cancelar', style: 'bg-transparent text-slate-400 hover:text-white', onClick: closeDialog }, { label: 'Confirmar', style: 'bg-orange-600 hover:bg-orange-500 text-white', onClick: () => { onConfirm(); closeDialog(); } }] });
    const showCustomDialog = (title, message, buttons) => setDialog({ isOpen: true, type: 'custom', title, message, buttons });

    const [scheduleData, setScheduleData] = useState({ date: '', endDate: '', vesselName: '', description: '', id: null, batchId: null });
    const [showScheduleModal, setShowScheduleModal] = useState(false);
    const [selectedDateEvents, setSelectedDateEvents] = useState(null); 

    const initialFormState = {
        controlNumber: '', branch: window.AppConstants.SAAM_BRANCHES[0], vesselName: '', enginePosition: '',
        engineModel: '', engineSerial: '', maintenanceType: window.AppConstants.MAINTENANCE_TYPES[0], maintenanceTypeOther: '',
        technicianName: '', 
        executionPeriods: [{ id: Date.now(), date: new Date().toISOString().split('T')[0], startTime: '08:00', endTime: '17:00' }],
        tasksExecuted: '', notes: '', runningHours: '', photos: [], parts: [],
        technicianSignature: null, clientSignature: null
    };

    const [formData, setFormData] = useState(initialFormState);

    // ==============================================================================
    // A MÁGICA DO AUTO-SAVE (ANTI-BURRICE)
    // ==============================================================================
    useEffect(() => {
        if (rawView === 'form' && formData.vesselName !== undefined) {
            if (formData.vesselName.trim() !== '' || formData.tasksExecuted.trim() !== '') {
                localStorage.setItem('rb_draft', JSON.stringify(formData));
            }
        }
    }, [formData, rawView]);

    const setView = (newView) => {
        setRawView(newView);
        window.history.pushState({ view: newView }, '', `#${newView}`);
        window.scrollTo(0, 0); 
    };

    useEffect(() => {
        const handlePopState = (event) => {
            if (event.state && event.state.view) setRawView(event.state.view);
            else {
                const fallback = window.auth?.currentUser ? 'dashboard' : 'auth';
                setRawView(fallback);
                window.history.replaceState({ view: fallback }, '', `#${fallback}`);
            }
        };
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    useEffect(() => { const l = document.getElementById('loading-screen'); if(l) l.style.display = 'none'; }, []);

    // Título da aba = nome do arquivo ao imprimir/baixar o PDF
    const reportTitle = (d) => d.vesselName ? `RB - ${d.vesselName.toUpperCase()} - ${d.enginePosition ? d.enginePosition.toUpperCase() : 'GERAL'} - ${d.executionPeriods?.[0]?.date || 'DATA'}` : "Novo Relatorio";

    useEffect(() => {
        document.title = (rawView === 'form' || rawView === 'preview') ? reportTitle(formData) : "Retiblocos System";
    }, [formData, rawView]);

    useEffect(() => {
        if(!window.auth) return;
        const unsubscribe = window.auth.onAuthStateChanged(async (u) => {
            setUser(u);
            if (u) {
                if (u.isAnonymous) return await window.auth.signOut();
                const doc = await window.db.collection('users').doc(u.uid).get();
                if (doc.exists) {
                    const userData = doc.data(); setCurrentUserData(userData);
                } else setCurrentUserData({ name: u.email, role: 'client' }); 
                
                const targetView = !localStorage.getItem('hasSeenIntro') ? 'intro' : 'dashboard';
                setRawView(targetView); window.history.replaceState({ view: targetView }, '', `#${targetView}`);
            } else {
                setCurrentUserData(null); setRawView('auth'); window.history.replaceState({ view: 'auth' }, '', '#auth');
            }
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (!user || !window.db) return;
        const unsubReports = window.db.collection('artifacts').doc(appId).collection('public_reports').orderBy('savedAt', 'desc').limit(500).onSnapshot(s => setReports(s.docs.map(d => ({ ...d.data(), id: d.id }))));
        const unsubSchedules = window.db.collection('artifacts').doc(appId).collection('schedules').orderBy('date', 'asc').onSnapshot(s => setSchedules(s.docs.map(d => ({ ...d.data(), id: d.id }))));
        return () => { unsubReports(); unsubSchedules(); };
    }, [user]);

    const finishIntro = () => { localStorage.setItem('hasSeenIntro', 'true'); setView('dashboard'); };
    const formatDate = (d) => { if(!d) return '--/--/----'; const parts = d.split('-'); if(parts.length !== 3) return d; return `${parts[2]}/${parts[1]}/${parts[0]}`; };

    const calculateDuration = (periods) => {
        if (!periods || periods.length === 0) return "--";
        let totalMs = 0;
        periods.forEach(p => {
            const s = new Date(`${p.date}T${p.startTime}`);
            const e = new Date(`${p.date}T${p.endTime}`);
            if (!isNaN(s) && !isNaN(e) && e >= s) totalMs += (e - s);
        });
        const hours = Math.floor(totalMs / 3600000);
        const mins = Math.round((totalMs % 3600000) / 60000);
        return `${hours}h ${mins}min`;
    };

    const applyRetrocompatibility = (report) => {
        let safeData = { ...initialFormState, ...report };
        if (safeData.startDate && (!safeData.executionPeriods || safeData.executionPeriods.length === 0)) {
            safeData.executionPeriods = [{ id: Date.now(), date: safeData.startDate, startTime: safeData.startTime || '08:00', endTime: safeData.endTime || '17:00' }];
        }
        return safeData;
    };

    // --- AGENDAMENTOS ---
    const saveSchedule = async () => { 
        if(!scheduleData.date || !scheduleData.vesselName) return showAlert("Atenção", "Preencha a data inicial e o nome da embarcação.");
        try {
            const colRef = window.db.collection('artifacts').doc(appId).collection('schedules');
            const baseData = { vesselName: scheduleData.vesselName, description: scheduleData.description };
            if (scheduleData.id) {
                await colRef.doc(scheduleData.id).update({ ...baseData, date: scheduleData.date }); showAlert("Sucesso", "Agendamento atualizado!");
            } else {
                if (scheduleData.endDate && scheduleData.endDate !== scheduleData.date) {
                    let currDate = new Date(scheduleData.date + 'T12:00:00'); let lastDate = new Date(scheduleData.endDate + 'T12:00:00');
                    if (lastDate < currDate) return showAlert("Erro Lógico", "A data final precisa ser maior que a data inicial.");
                    const diffDays = Math.ceil(Math.abs(lastDate - currDate) / (1000 * 60 * 60 * 24)); 
                    if (diffDays > 60) return showAlert("Exagero", "Você não pode agendar mais de 60 dias seguidos para evitar sobrecarga.");
                    const newBatchId = 'LOTE_' + Date.now().toString();
                    const batch = window.db.batch();
                    while (currDate <= lastDate) {
                        const dateStr = currDate.toISOString().split('T')[0];
                        batch.set(colRef.doc(), { ...baseData, date: dateStr, batchId: newBatchId });
                        currDate.setDate(currDate.getDate() + 1);
                    }
                    await batch.commit(); showAlert("Sucesso", `Foram criados ${diffDays + 1} dias de agendamento em lote!`);
                } else {
                    await colRef.add({ ...baseData, date: scheduleData.date, batchId: null }); showAlert("Sucesso", "Serviço agendado!");
                }
            }
            setShowScheduleModal(false); setScheduleData({ date: '', endDate: '', vesselName: '', description: '', id: null, batchId: null }); setSelectedDateEvents(null); 
        } catch(e) { console.error(e); showAlert("Erro", "Erro ao salvar agendamento."); }
    };
    const openEditSchedule = (evt) => { setScheduleData({ id: evt.id, date: evt.date || '', endDate: '', vesselName: evt.vesselName || '', description: evt.description || '', batchId: evt.batchId || null }); setShowScheduleModal(true); };
    const deleteSchedule = (id) => { 
        if (!id) return;
        const scheduleToDelete = schedules.find(s => s.id === id);
        if (scheduleToDelete && scheduleToDelete.batchId) {
            showCustomDialog("Excluir Agendamento em Lote", "Este serviço faz parte de um lote. Apagar apenas este dia ou todo o lote?", [
                { label: "Apagar Todo o Lote", style: "bg-red-600 hover:bg-red-500 text-white w-full sm:w-auto", onClick: async () => {
                    closeDialog(); try {
                        const qs = await window.db.collection('artifacts').doc(appId).collection('schedules').where('batchId', '==', scheduleToDelete.batchId).get();
                        const batch = window.db.batch(); qs.forEach(doc => batch.delete(doc.ref)); await batch.commit();
                        setSelectedDateEvents(null); showAlert("Faxina Feita", "Lote inteiro excluído.");
                    } catch(e) { showAlert("Erro", "Erro ao excluir o lote."); }
                }},
                { label: "Apagar Só Este Dia", style: "bg-orange-600 hover:bg-orange-500 text-white w-full sm:w-auto", onClick: async () => {
                    closeDialog(); try { await window.db.collection('artifacts').doc(appId).collection('schedules').doc(id).delete(); setSelectedDateEvents(p => { if (!p) return null; const n = p.events.filter(e => e.id !== id); return n.length > 0 ? { ...p, events: n } : null; }); } catch(e) { showAlert("Erro", "Falha ao excluir."); }
                }},
                { label: "Cancelar", style: "bg-slate-700 hover:bg-slate-600 text-white w-full sm:w-auto", onClick: closeDialog }
            ]);
        } else {
            showConfirm("Excluir Agendamento", "Tem certeza que deseja apagar este agendamento?", async () => {
                try { await window.db.collection('artifacts').doc(appId).collection('schedules').doc(id).delete(); setSelectedDateEvents(p => { if (!p) return null; const n = p.events.filter(e => e.id !== id); return n.length > 0 ? { ...p, events: n } : null; }); } catch(e) { showAlert("Erro", "Falha ao excluir."); }
            });
        }
    };
    const purgeOldSchedules = () => { 
        const today = new Date(); today.setHours(0,0,0,0);
        const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
        const oldOnes = schedules.filter(s => s.date < todayStr);
        if(oldOnes.length === 0) return showAlert("Tranquilo", "O seu calendário já está limpo.");
        showCustomDialog("Faxina de Calendário", `Encontrados ${oldOnes.length} agendamentos antigos. Deletar permanentemente?`, [
            { label: "Sim, Excluir Tudo", style: "bg-red-600 hover:bg-red-500 text-white", onClick: async () => {
                closeDialog(); try { const batch = window.db.batch(); const colRef = window.db.collection('artifacts').doc(appId).collection('schedules'); oldOnes.forEach(s => batch.delete(colRef.doc(s.id))); await batch.commit(); showAlert("Sistema Limpo", "Todos os agendamentos antigos foram pulverizados com sucesso."); } catch (e) { showAlert("Erro", "Falha ao executar a faxina."); }
            }},
            { label: "Cancelar", style: "bg-slate-700 hover:bg-slate-600 text-white", onClick: closeDialog }
        ]);
    };

    // --- LÓGICA DE RELATÓRIOS ---
    const startNewReport = () => {
        const draft = localStorage.getItem('rb_draft');
        if (draft) {
            try {
                const parsedDraft = JSON.parse(draft);
                if (parsedDraft.vesselName || parsedDraft.tasksExecuted) {
                    showCustomDialog(
                        "Rascunho Encontrado", 
                        "Você tem um relatório que não foi finalizado. Deseja continuar de onde parou ou apagar e começar do zero?", 
                        [
                            { label: "Recuperar", style: "bg-blue-600 hover:bg-blue-500 text-white w-full sm:w-auto", onClick: () => { setFormData(parsedDraft); setView('form'); closeDialog(); } },
                            { label: "Descartar", style: "bg-red-600 hover:bg-red-500 text-white w-full sm:w-auto", onClick: () => { localStorage.removeItem('rb_draft'); setFormData({ ...initialFormState, technicianName: currentUserData?.name || '' }); setView('form'); closeDialog(); } }
                        ]
                    );
                    return; 
                }
            } catch (e) { console.error("Rascunho corrompido"); }
        }
        setFormData({ ...initialFormState, technicianName: currentUserData?.name || '' }); 
        setView('form'); 
    };
    
    const openPreview = (e, report) => { if(e) e.stopPropagation(); setFormData(applyRetrocompatibility(report)); setView('preview'); };
    const editReport = (e, report) => { if(e) e.stopPropagation(); setFormData(applyRetrocompatibility(report)); setView('form'); };
    const deleteReport = (e, id) => { if(e) e.stopPropagation(); if(!id) return; showConfirm("Excluir Relatório", "Tem certeza que deseja apagar este relatório permanentemente?", async () => { try { await window.db.collection('artifacts').doc(appId).collection('public_reports').doc(id).delete(); } catch (err) { showAlert("Erro", "Erro ao excluir o relatório."); } }); };

    const updateBillingStatus = async (e, id, newStatus) => {
        if(e) e.stopPropagation();
        try {
            await window.db.collection('artifacts').doc(appId).collection('public_reports').doc(id).update({
                billingStatus: newStatus,
                isBilled: newStatus === 'billed'
            });
        } catch (err) { showAlert("Erro", "Falha ao atualizar status de cobrança."); }
    };

    const updateBillingNote = async (id, note) => {
        try {
            await window.db.collection('artifacts').doc(appId).collection('public_reports').doc(id).update({ billingNote: note });
        } catch (err) { console.error("Nota não salva:", err); }
    };

    // Gera o PDF como arquivo e baixa direto (o iOS bloqueia window.print() chamado com atraso)
    const downloadPdf = async (data = formData) => {
        const src = document.querySelector('.print-container');
        if (!src || !window.html2canvas || !window.jspdf) return showAlert("Erro", "Não foi possível gerar o PDF. Recarregue a página.");
        setIsPrinting(true);
        const W = 718, H = Math.floor(W * 277 / 190); // área útil do A4 (190x277mm, margem 10mm) em px
        const clone = src.cloneNode(true); clone.classList.remove('print-only');
        const holder = document.createElement('div');
        holder.style.cssText = `position:fixed;left:-10000px;top:0;width:${W}px;background:#fff`;
        holder.appendChild(clone); document.body.appendChild(holder);
        try {
            // Fotos em linhas de 2: cada linha é um bloco que nunca é cortado entre páginas
            const grid = clone.querySelector('.photo-grid');
            if (grid) { const cards = [...grid.children]; grid.className = 'space-y-4'; for (let i = 0; i < cards.length; i += 2) { const row = document.createElement('div'); row.className = 'grid grid-cols-2 gap-4'; cards.slice(i, i + 2).forEach(c => row.appendChild(c)); grid.appendChild(row); } }
            // Baixa cada foto de novo (sem cache) como arquivo local: a cópia em cache da tela não tem CORS e o html2canvas a descartava.
            // Exige CORS liberado no Firebase Storage (ver cors.json).
            let failedPhotos = 0;
            await Promise.all([...clone.querySelectorAll('img')].map(async img => {
                if (img.src.startsWith('data:')) return;
                try { const blob = await (await fetch(img.src, { cache: 'no-store' })).blob(); img.src = URL.createObjectURL(blob); await img.decode(); } catch (e) { failedPhotos++; }
            }));
            const blocks = [...clone.children].flatMap(b => [...b.children].includes(grid) ? [...b.children].flatMap(c => c === grid ? [...grid.children] : [c]) : [b]);
            // Pontos de corte: um bloco que não cabe na página vai inteiro pra próxima (se for maior que uma página, é fatiado)
            const top0 = clone.getBoundingClientRect().top, total = Math.ceil(clone.getBoundingClientRect().height);
            const cuts = [0];
            for (const b of blocks) {
                const r = b.getBoundingClientRect(), t = r.top - top0, btm = r.bottom - top0;
                while (btm - cuts[cuts.length - 1] > H) cuts.push(t > cuts[cuts.length - 1] ? t : cuts[cuts.length - 1] + H);
            }
            cuts.push(total);
            const scale = Math.min(2, Math.sqrt(16e6 / (W * total))); // iOS não aceita canvas acima de ~16 milhões de pixels
            const canvas = await window.html2canvas(clone, { scale, useCORS: true, backgroundColor: '#ffffff' });
            const pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' });
            let pages = 0;
            for (let i = 0; i < cuts.length - 1; i++) {
                const h = cuts[i + 1] - cuts[i]; if (h <= 0) continue;
                const page = document.createElement('canvas'); page.width = canvas.width; page.height = Math.round(h * scale);
                page.getContext('2d').drawImage(canvas, 0, Math.round(cuts[i] * scale), canvas.width, page.height, 0, 0, page.width, page.height);
                if (pages++) pdf.addPage();
                pdf.addImage(page.toDataURL('image/jpeg', 0.92), 'JPEG', 10, 10, 190, h * 190 / W);
            }
            const name = reportTitle(data).replace(/[\\/:*?"<>|]+/g, '-'); // tira só caracteres proibidos em nome de arquivo
            const warn = failedPhotos ? `\n\nAtenção: ${failedPhotos} foto(s) não puderam ser incluídas.` : '';
            const file = new File([pdf.output('blob')], `${name}.pdf`, { type: 'application/pdf' });
            // Celular: compartilha o arquivo em si (pdf.save abria um link blob: que ia junto ao compartilhar).
            // O share precisa vir de um toque do usuário, por isso o botão no aviso.
            if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
                setDialog({ isOpen: true, type: 'alert', title: 'PDF pronto', message: `Toque em "Compartilhar PDF" para salvar ou enviar.${warn}`, buttons: [
                    { label: 'Cancelar', style: 'bg-transparent text-slate-400 hover:text-white', onClick: closeDialog },
                    { label: 'Compartilhar PDF', style: 'bg-blue-600 hover:bg-blue-500 text-white', onClick: () => { closeDialog(); navigator.share({ files: [file] }).catch(() => {}); } }
                ] });
            } else {
                pdf.save(`${name}.pdf`);
                if (warn) showAlert("Aviso", warn.trim());
            }
        } catch (err) { showAlert("Erro", "Falha ao gerar o PDF."); } finally { holder.remove(); setIsPrinting(false); }
    };

    const printDirect = (e, report) => { if(e) e.stopPropagation(); const data = applyRetrocompatibility(report); setFormData(data); setView('preview'); setTimeout(() => downloadPdf(data), 300); };

    const saveToCloud = async (dataToSave = null, silent = false) => {
        if (!user) return showAlert("Aviso", "Conectando ao servidor...");
        if (!silent) setIsSaving(true);
        const payload = dataToSave || formData; const { id, ...dataLimpa } = payload;
        dataLimpa.createdBy = user.uid; dataLimpa.createdByName = currentUserData?.name || 'Desconhecido';
        try {
            const docData = { ...dataLimpa, savedAt: new Date().toISOString() };
            if (new Blob([JSON.stringify(docData)]).size > 950000) { showAlert("Erro", "Texto muito pesado."); if(!silent) setIsSaving(false); return false; }
            const colRef = window.db.collection('artifacts').doc(appId).collection('public_reports');
            if (payload.id) { await colRef.doc(payload.id).update(docData); } else { const ref = await colRef.add(docData); setFormData(p => ({ ...p, id: ref.id })); }
            localStorage.removeItem('rb_draft');
            if(!silent) showAlert("Sucesso", "Relatório salvo!"); return true;
        } catch (e) { showAlert("Erro", "Erro crítico."); return false; } finally { if(!silent) setIsSaving(false); }
    };

    const handlePhotoUpload = async (e) => {
        if (!storage) return showAlert("Erro Crítico", "Storage não configurado.");
        if (e.target.files) {
            const files = Array.from(e.target.files); const remaining = window.AppConstants.MAX_PHOTOS - formData.photos.length;
            if (remaining <= 0) return showAlert("Aviso", `Você já atingiu o limite de ${window.AppConstants.MAX_PHOTOS} fotos.`);
            setIsUploading(true);
            try {
                const processed = await Promise.all(files.slice(0, remaining).map(async (f) => {
                    const comp = await compressImage(f, 0.6, 800); const blob = dataURLtoBlob(comp);
                    const name = `${Date.now()}_${Math.random().toString(36).substring(7)}.jpg`;
                    const ref = storage.ref().child(`images/${name}`); await ref.put(blob);
                    const url = await ref.getDownloadURL(); return { id: Date.now() + Math.random(), url, caption: '' };
                }));
                setFormData(p => ({ ...p, photos: [...p.photos, ...processed] }));
            } catch (err) { showAlert("Erro", "Falha no upload."); } finally { setIsUploading(false); }
        }
    };
    
    const saveTechSig = (d) => { setFormData(p => ({...p, technicianSignature: d})); setView('sig_client'); };
    const finalizeReport = async (clientSig) => { const finalData = { ...formData, clientSignature: clientSig }; setFormData(finalData); const saved = await saveToCloud(finalData, true); setView('preview'); if(!saved) showAlert("Aviso", "Não sincronizou, mas o PDF pode ser gerado."); };
    const saveClientSig = (d) => finalizeReport(d);
    const skipClientSig = () => finalizeReport(null);
    const shareData = async () => {
        const dataStr = JSON.stringify(formData, null, 2); const dateStr = formData.executionPeriods?.[0]?.date || 'DATA';
        const file = new File([dataStr], `RB_${formData.vesselName}_${dateStr}.json`, { type: 'application/json' });
        if (navigator.share && navigator.canShare({ files: [file] })) try { await navigator.share({ files: [file] }); } catch (e) {}
        else { const l = document.createElement('a'); l.href = URL.createObjectURL(file); l.download = file.name; l.click(); }
    };

    if (rawView === 'loading') return <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center"><Icons.Spinner size={40} className="text-[var(--rb-orange)] mb-4" /><p className="text-slate-400 font-bold tracking-widest uppercase text-xs">Conectando ao Retiblocos...</p></div>;

    const isTechUser = currentUserData?.role === 'tech' || currentUserData?.role === 'master';

    return (
        <div className="min-h-screen relative">
            {/* ROTEADOR MODULAR DE TELAS */}
            {rawView === 'intro' && <IntroAnimation onFinish={finishIntro} />}
            {rawView === 'auth' && <SafeComponent name="AuthView" props={{}} />}
            {rawView === 'dashboard' && <SafeComponent name="DashboardView" props={{ reports, startNewReport, editReport, deleteReport, openPreview, printDirect, updateBillingStatus, updateBillingNote, formatDate, setView, currentUser: currentUserData, showConfirm }} />}
            {rawView === 'admin' && <SafeComponent name="AdminView" props={{ setView, showAlert, showConfirm, purgeOldSchedules, reports }} />}
            
            {/* CALENDÁRIO */}
            {rawView === 'calendar' && (
                <div className="no-print max-w-3xl mx-auto p-4 space-y-6 fade-in">
                    <div className="flex items-center gap-4 mb-4"><button onClick={() => setView('dashboard')} className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700"><window.Icons.ArrowLeft/></button><h1 className="text-xl font-bold text-white">Agenda de Serviços</h1></div>
                    <SafeComponent 
                        name="CalendarView" 
                        props={{ 
                            reports, schedules, 
                            onDateClick: (date, events) => { 
                                if(events.length > 0) setSelectedDateEvents({ date, events }); 
                                else showConfirm("Agendar Serviço", `Criar agendamento para ${formatDate(date)}?`, () => { setScheduleData({date, endDate: '', vesselName: '', description: '', id: null, batchId: null}); setShowScheduleModal(true); }); 
                            }, 
                            onAddSchedule: () => { setScheduleData({date: '', endDate: '', vesselName: '', description: '', id: null, batchId: null}); setShowScheduleModal(true); } 
                        }} 
                    />
                </div>
            )}
            
            {/* CABEÇALHO DO FORMULÁRIO/PREVIEW */}
            {(rawView === 'form' || rawView === 'preview') && (
                <div className="no-print bg-slate-800 border-b border-slate-700 sticky top-0 z-30 shadow-lg">
                    <div className="max-w-2xl mx-auto p-3 flex justify-between items-center">
                        <button onClick={() => setView('dashboard')} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><window.Icons.Home size={18} /><span className="text-xs font-bold uppercase hidden sm:inline">Início</span></button>
                        <div className="flex items-center gap-2"><div className="bg-orange-600 w-6 h-6 rounded flex items-center justify-center font-black text-white text-[10px]">RB</div><span className="font-bold text-sm text-white uppercase tracking-wider">{rawView === 'preview' ? 'Finalizado' : 'Edição'}</span></div>
                        <div className="flex gap-2">
                            {rawView === 'form' && <button onClick={() => saveToCloud()} disabled={isSaving || isUploading} className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 disabled:opacity-50"><window.Icons.Save size={18}/></button>}
                            {rawView === 'preview' && <button onClick={() => setView('form')} className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded text-xs font-bold text-slate-200">Editar</button>}
                        </div>
                    </div>
                </div>
            )}
            
            {/* RENDERIZAÇÃO DIRETA DA TELA DE FORMULÁRIO E ASSINATURA */}
            {rawView === 'form' && <SafeComponent name="ReportFormView" props={{ formData, setFormData, handlePhotoUpload, isUploading, setView, isFormValid: (formData.vesselName && formData.technicianName && formData.executionPeriods?.length > 0), showConfirm }} />}
            {rawView === 'sig_tech' && <SignaturePad title="Assinatura do Técnico" onSave={saveTechSig} onCancel={() => setView('form')} />}
            {rawView === 'sig_client' && <SignaturePad title="Assinatura Cliente" onSave={saveClientSig} onSkip={skipClientSig} onCancel={() => setView('sig_tech')} />}
            
            {/* PREVIEW E PDF */}
            {rawView === 'preview' && (
                <>
                    <SafeComponent name="ReportPreviewView" props={{ startNewReport, setView, handlePrint: () => window.print(), handleDownload: () => downloadPdf(), isPrinting, shareData }} />
                    <SafeComponent name="PrintLayoutView" props={{ formData, formatDate, duration: calculateDuration(formData.executionPeriods) }} />
                </>
            )}
            
            {/* --- MODAIS DE SOBREPOSIÇÃO (Agendamento) --- */}
            {showScheduleModal && (
                <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-slate-800 p-6 rounded-2xl w-full max-w-sm border border-slate-700 shadow-2xl">
                        <div className="flex justify-between items-center mb-4"><h3 className="text-lg font-bold text-white flex items-center gap-2">{scheduleData.id ? <window.Icons.Pen size={18}/> : <window.Icons.Plus size={18}/>} {scheduleData.id ? 'Editar Agendamento' : 'Novo Agendamento'}</h3>{scheduleData.batchId && <span className="bg-purple-500/20 text-purple-400 text-[10px] px-2 py-0.5 rounded font-bold border border-purple-500/30 flex items-center gap-1"><window.Icons.Layers size={12}/> Lote</span>}</div>
                        <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-2">
                                <div><label className="text-[10px] text-slate-400 font-bold uppercase ml-1">Data Inicial</label><input type="date" className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2.5 text-white text-sm" value={scheduleData.date} onChange={e => setScheduleData({...scheduleData, date: e.target.value})} /></div>
                                <div><label className="text-[10px] text-slate-400 font-bold uppercase ml-1">Data Final</label><input type="date" className={`w-full bg-slate-900 border border-slate-600 rounded-lg p-2.5 text-white text-sm ${scheduleData.id ? 'opacity-50 cursor-not-allowed' : ''}`} value={scheduleData.endDate} onChange={e => setScheduleData({...scheduleData, endDate: e.target.value})} disabled={!!scheduleData.id} title={scheduleData.id ? "Apenas em novos agendamentos" : "Opcional. Preencha para criar múltiplos dias."} /></div>
                            </div>
                            <input type="text" placeholder="Embarcação" className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white uppercase" value={scheduleData.vesselName} onChange={e => setScheduleData({...scheduleData, vesselName: e.target.value})} />
                            <input type="text" placeholder="Descrição Rápida..." className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white" value={scheduleData.description} onChange={e => setScheduleData({...scheduleData, description: e.target.value})} />
                        </div>
                        <div className="flex gap-3 mt-6"><button onClick={() => setShowScheduleModal(false)} className="flex-1 py-3 text-slate-400 font-bold hover:bg-slate-700 rounded-lg transition-colors">Cancelar</button><button onClick={saveSchedule} className="flex-1 py-3 bg-orange-600 hover:bg-orange-500 transition-colors text-white rounded-lg font-bold shadow-lg shadow-orange-900/20">{scheduleData.id ? 'Atualizar Dia' : 'Agendar'}</button></div>
                    </div>
                </div>
            )}
            
            {/* MODAL: DETALHES DOS EVENTOS DE UM DIA */}
            {selectedDateEvents && (
                <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-slate-800 rounded-2xl w-full max-w-md border border-slate-700 overflow-hidden shadow-2xl">
                        <div className="bg-slate-900 p-4 border-b border-slate-700 flex justify-between items-center"><h3 className="text-lg font-bold text-white capitalize">{formatDate(selectedDateEvents.date)}</h3><button onClick={() => setSelectedDateEvents(null)} className="text-slate-400 hover:text-white"><window.Icons.ArrowLeft className="rotate-180"/></button></div>
                        <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
                            {selectedDateEvents.events.length === 0 && <p className="text-slate-500 text-center py-4">Nenhum evento.</p>}
                            {selectedDateEvents.events.map((evt, idx) => (
                                <div key={idx} className={`p-3 rounded-lg border flex justify-between items-center ${evt.type === 'report' ? 'bg-green-900/20 border-green-500/30' : 'bg-orange-900/20 border-orange-500/30'}`}>
                                    <div className="overflow-hidden mr-3">
                                        <div className="flex items-center gap-2 mb-1"><span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${evt.type === 'report' ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'}`}>{evt.type === 'report' ? 'Realizado' : 'Agendado'}</span>{evt.batchId && <span className="text-[10px] font-bold text-purple-400 flex items-center gap-0.5"><window.Icons.Layers size={10}/> Lote</span>}<span className="text-xs text-slate-400 font-mono hidden sm:inline">{evt.time}</span></div>
                                        <h4 className="font-bold text-white text-sm truncate uppercase">{evt.title}</h4>{evt.description && <p className="text-xs text-slate-400 truncate">{evt.description}</p>}
                                    </div>
                                    <div className="flex gap-2 shrink-0">{evt.type === 'schedule' ? (<><button onClick={() => {openEditSchedule(evt); setSelectedDateEvents(null);}} className="p-2 bg-blue-600/20 text-blue-400 rounded hover:bg-blue-600/40"><window.Icons.Pen size={16}/></button><button onClick={() => deleteSchedule(evt.id)} className="p-2 bg-red-600/20 text-red-400 rounded hover:bg-red-600/40"><window.Icons.Trash size={16}/></button></>) : (<button onClick={() => { setSelectedDateEvents(null); if(isTechUser) editReport(null, evt.data); else openPreview(null, evt.data); }} className="p-2 bg-slate-700 text-slate-300 rounded hover:bg-slate-600"><window.Icons.Eye size={16}/></button>)}</div>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 border-t border-slate-700 bg-slate-900/50"><button onClick={() => { setScheduleData({date: selectedDateEvents.date, endDate: '', vesselName: '', description: '', id: null, batchId: null}); setShowScheduleModal(true); setSelectedDateEvents(null); }} className="w-full py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-bold text-sm flex items-center justify-center gap-2"><window.Icons.Plus size={16}/> Adicionar Outro Agendamento</button></div>
                    </div>
                </div>
            )}
            
            {/* O NOVO SISTEMA DE DIÁLOGO TURBINADO */}
            {dialog.isOpen && (
                <div className="fixed inset-0 z-[99999] bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-4 fade-in">
                    <div className="bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 w-full max-w-sm overflow-hidden transform transition-all">
                        <div className={`p-4 border-b flex items-center gap-3 ${dialog.type === 'confirm' ? 'border-orange-500/30 bg-orange-500/10 text-orange-400' : dialog.type === 'custom' ? 'border-purple-500/30 bg-purple-500/10 text-purple-400' : dialog.title.includes('Erro') || dialog.title.includes('Crítico') ? 'border-red-500/30 bg-red-500/10 text-red-400' : 'border-blue-500/30 bg-blue-500/10 text-blue-400'}`}>
                            {dialog.type === 'custom' ? <window.Icons.Layers size={20}/> : dialog.type === 'confirm' || dialog.title.includes('Erro') ? <window.Icons.Alert size={20}/> : <window.Icons.Check size={20}/>}
                            <h3 className="text-lg font-bold">{dialog.title}</h3>
                        </div>
                        <div className="p-6 text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">{dialog.message}</div>
                        <div className={`p-4 border-t border-slate-700 bg-slate-900/50 flex ${dialog.buttons.length > 2 ? 'flex-col gap-2' : 'justify-end gap-3'}`}>
                            {dialog.buttons.map((btn, i) => <button key={i} onClick={btn.onClick} className={`px-5 py-2.5 rounded-xl font-bold transition-all shadow-md ${btn.style}`}>{btn.label}</button> )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
