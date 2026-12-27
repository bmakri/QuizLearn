
/* =========================================
   ΚΟΙΝΟΣ ΜΗΧΑΝΙΣΜΟΣ ΔΙΑΛΟΓΩΝ
   ========================================= */

const UI = {

    dialogQueue: Promise.resolve(),

    showMessage(message, options = {}) {

        const display = () => new Promise((resolve) => {

            const dialog = document.getElementById('appDialog');
            const title = document.getElementById('appDialogTitle');
            const messageEl = document.getElementById('appDialogMessage');
            const icon = document.getElementById('appDialogIcon');

            const okButton = document.getElementById('appDialogOk');
            const cancelButton = document.getElementById('appDialogCancel');

            const inputGroup = document.getElementById('appDialogInputGroup');
            const input = document.getElementById('appDialogInput');
            const inputLabel = document.getElementById('appDialogInputLabel');

            const type = options.type || 'info';

            const isConfirm = type === 'confirm';
            const isPrompt = type === 'prompt';

            const previousFocus =
                options.returnFocus || document.activeElement;

            const icons = {
                error: '❌',
                success: '✅',
                warning: '⚠️',
                info: 'ℹ️',
                confirm: '❓',
                prompt: '✏️'
            };

            const titles = {
                error: 'Σφάλμα',
                success: 'Επιτυχής ολοκλήρωση',
                warning: 'Προειδοποίηση',
                info: 'Ενημέρωση',
                confirm: 'Επιβεβαίωση',
                prompt: 'Εισαγωγή στοιχείων'
            };

            dialog.dataset.type = type;

            dialog.setAttribute(
                'role',
                isPrompt || isConfirm || type === 'info'
                    ? 'dialog'
                    : 'alertdialog'
            );

            title.textContent = options.title || titles[type];
            messageEl.textContent = String(message ?? '');
            icon.textContent = icons[type] || icons.info;

            inputGroup.hidden = !isPrompt;
            input.disabled = !isPrompt;

            inputLabel.textContent =
                options.inputLabel || 'Όνομα αρχείου';

            input.value = isPrompt
                ? String(options.defaultValue ?? '')
                : '';

            cancelButton.hidden = !(isConfirm || isPrompt);

            cancelButton.textContent =
                options.cancelText || 'Ακύρωση';

            okButton.textContent =
                options.okText ||
                (isConfirm ? 'Επιβεβαίωση' : 'Εντάξει');

            dialog.returnValue = 'cancel';

            // Καθορισμός αρχικής εστίασης.

            okButton.removeAttribute('autofocus');
            cancelButton.removeAttribute('autofocus');
            input.removeAttribute('autofocus');

            const focusTarget = isPrompt
                ? input
                : isConfirm
                    ? cancelButton
                    : okButton;

            focusTarget.setAttribute('autofocus', '');

            function handleCancel(event) {
                event.preventDefault();
                dialog.close('cancel');
            }

            function handleInputKey(event) {

                if (event.key === 'Enter' &&
                    !event.isComposing) {

                    event.preventDefault();
                    dialog.close('ok');
                }
            }

            function handleClose() {

                dialog.removeEventListener(
                    'cancel', handleCancel
                );

                input.removeEventListener(
                    'keydown', handleInputKey
                );

                const confirmed = dialog.returnValue === 'ok';

                const result = isPrompt
                    ? (confirmed ? input.value : null)
                    : confirmed;

                input.value = '';
                input.disabled = true;
                inputGroup.hidden = true;

                if (
                    previousFocus instanceof HTMLElement &&
                    previousFocus.isConnected &&
                    !previousFocus.disabled &&
                    previousFocus.getClientRects().length
                ) {
                    previousFocus.focus();
                }

                resolve(result);
            }

            dialog.addEventListener(
                'cancel', handleCancel
            );

            dialog.addEventListener(
                'close', handleClose, { once: true }
            );

            if (isPrompt) {
                input.addEventListener(
                    'keydown', handleInputKey
                );
            }

            dialog.showModal();

            focusTarget.focus();

            if (isPrompt) {
                input.select();
            }

        });

        const pending = this.dialogQueue.then(display);

        this.dialogQueue = pending.catch(() => {});

        return pending;
    },

    error(message, options = {}) {
        return this.showMessage(message, {
            ...options,
            type: 'error'
        });
    },

    success(message, options = {}) {
        return this.showMessage(message, {
            ...options,
            type: 'success'
        });
    },

    warning(message, options = {}) {
        return this.showMessage(message, {
            ...options,
            type: 'warning'
        });
    },

    info(message, options = {}) {
        return this.showMessage(message, {
            ...options,
            type: 'info'
        });
    },

    showConfirm(message, options = {}) {
        return this.showMessage(message, {
            ...options,
            type: 'confirm'
        });
    },

    showPrompt(message, options = {}) {
        return this.showMessage(message, {
            ...options,
            type: 'prompt'
        });
    }
};



const picker=document.getElementById('picker');
const pickerBtn=document.getElementById('pickerBtn');

pickerBtn.addEventListener('click', () => {
    picker.click();
});
const filesEl=document.getElementById('files');
const summary=document.getElementById('summary');
const tbody=document.getElementById('tbody');
const downloadBtn=document.getElementById('download');
const xmlBtn=document.getElementById('downloadXML');
const clearBtn=document.getElementById('clear');
const referenceEl=document.getElementById('reference');
const metaBody=document.getElementById('metaBody');
const startIdEl=document.getElementById('startId');
let parsed=[];
let fileMeta=[];

const clean=s=>(s||'').replace(/\s+/g,' ').trim();
const esc=s=>JSON.stringify(s??'');
const html=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');

function inferCategory(fileName){
  return fileName
    .replace(/\.docx$/i,'')
    .replace(/-Difficulty$/i,'')
    .replace(/^\d+-[^-]+-/,'')
    .trim();
}
function correctIndex(letter){ return {A:0,B:1,C:2,D:3}[letter]; }

function parseText(text,fileName,chapter,images=new Map()){
  let lines=text.split(/\r?\n/).map(clean).filter(Boolean);
  const title=lines[0] || fileName.replace(/\.docx$/i,'');
  const keyAt=lines.findIndex(x=>x.toLowerCase()==='answer key');
  const main=keyAt>=0?lines.slice(0,keyAt):lines;
  const keyLines=keyAt>=0?lines.slice(keyAt+1):[];

  let starts=[];
  main.forEach((x,i)=>{if(/^\d+\.\s+/.test(x)) starts.push(i)});
  let qs=[];

  starts.forEach((start,p)=>{
    const end=p+1<starts.length?starts[p+1]:main.length;
    const block=main.slice(start,end);
    const m=block[0].match(/^(\d+)\.\s+(.*)$/);
    if(!m)return;
    let qparts=[m[2]], ans={A:[],B:[],C:[],D:[]}, hint=[], difficulty='';
    let mode='q', letter=null, image=null, imageAlt='';
    function takeImage(line) {
      return line.replace(/QUIZLEARNIMG_[a-f0-9]+_\d+_END/g, token => {
        if (!images.has(token)) return token;
        if (mode !== 'q' || image) throw new Error('Επιτρέπεται μία εικόνα μόνο στην εκφώνηση κάθε ερώτησης.');
        ({image,imageAlt}=images.get(token)); images.delete(token); return '';
      }).trim();
    }
    qparts[0]=takeImage(qparts[0]);
    block.slice(1).forEach(line=>{
      let a=line.match(/^([A-D])\.\s*(.*)$/);
      let h=line.match(/^Hint\s*(.*)$/i);
      let d=line.match(/^Difficulty\s*(?:[:\-])?\s*(easy|medium|hard)\s*$/i);
      if (a || h || d) { if (line.match(/QUIZLEARNIMG_[a-f0-9]+_\d+_END/)) throw new Error('Εικόνα εκτός εκφώνησης.'); }
      else { line=takeImage(line); if (!line) return; }
      if(a){letter=a[1];ans[letter].push(a[2]);mode='a'}
      else if(h){hint.push(h[1]);letter=null;mode='h'}
      else if(d){difficulty=d[1].toLowerCase();letter=null;mode='d'}
      else if(mode==='q')qparts.push(line);
      else if(mode==='a'&&letter)ans[letter].push(line);
      else if(mode==='h')hint.push(line);
    });
    qs.push({
      localNo:+m[1],source:fileName,title,chapter,
      question:clean(qparts.join(' ')),
      category:inferCategory(fileName), difficulty:difficulty,
      answers:'ABCD'.split('').map(L=>clean(ans[L].join(' '))),
      hint:clean(hint.join(' ')),correct:null,explanation:'',image,imageAlt
    });
  });

  let key={}, current=null;
  keyLines.forEach(line=>{
    let m=line.match(/^(\d+)\.\s*([A-D])(?:\s+(.*))?$/);
    if(m){
      current=+m[1];
      key[current]={letter:m[2],explanation:clean(m[3]||'')};
    } else if(current!==null){
      key[current].explanation=clean(key[current].explanation+' '+line);
    }
  });

  qs.forEach(q=>{
    if(key[q.localNo]){
      q.correct=correctIndex(key[q.localNo].letter);
      q.explanation=key[q.localNo].explanation;
    }
  });
  if (images.size) throw new Error('Βρέθηκε εικόνα εκτός εκφώνησης.');
  return qs;
}

async function readDocx(file,chapter){
  const buffer=await file.arrayBuffer();
  const images = new Map();
  const nonce = Array.from(crypto.getRandomValues(new Uint32Array(2)), n=>n.toString(16)).join('');
  const result = await mammoth.convertToHtml({arrayBuffer:buffer}, {
    convertImage: mammoth.images.imgElement(async img => {
      const token = `QUIZLEARNIMG_${nonce}_${images.size}_END`;
      const image = `data:${img.contentType};base64,${await img.read('base64')}`;
      images.set(token, {image, imageAlt: img.altText || ''});
      return {src: token};
    })
  });
  if (!images.size) {
    const raw = await mammoth.extractRawText({arrayBuffer:buffer});
    return parseText(raw.value,file.name,chapter);
  }
  for (const data of images.values()) if (!QuizImages.valid(data.image)) throw new Error('Μη υποστηριζόμενη εικόνα ή μέγεθος άνω των 3 MB.');
  const doc = new DOMParser().parseFromString(result.value,'text/html');
  for (const img of doc.querySelectorAll('img')) {
    const token = img.getAttribute('src');
    if (!images.has(token)) throw new Error('Μη αναγνωρίσιμη εικόνα.');
    images.get(token).imageAlt = img.getAttribute('alt') || images.get(token).imageAlt;
    img.replaceWith(doc.createTextNode(' '+token+' '));
  }
  for (const br of doc.querySelectorAll('br')) br.replaceWith(doc.createTextNode('\n'));
  for (const el of doc.querySelectorAll('p,h1,h2,h3,h4,h5,h6,li,td,th')) el.append(doc.createTextNode('\n'));
  return parseText(doc.body.textContent,file.name,chapter,images);
}


function renderMeta(){
  metaBody.innerHTML='';
  if(!fileMeta.length){
    metaBody.innerHTML='<tr><td colspan="4" class="small">Επιλέξτε DOCX για να εμφανιστούν οι ρυθμίσεις.</td></tr>';
    return;
  }
  fileMeta.forEach((m,i)=>{
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td>${html(m.name)}</td>
		<td><input class="metaChapter" data-i="${i}" type="number" min="1" value="${m.chapter}" aria-label="Chapter για ${html(m.name)}" style="width:75px;padding:7px"></td>
		<td><input class="metaCategory" data-i="${i}" value="${html(m.category)}" aria-label="Category για ${html(m.name)}" style="min-width:260px;width:100%;padding:7px"></td>
      <td>${m.count}</td>`;
    metaBody.appendChild(tr);
  });
  metaBody.querySelectorAll('.metaChapter').forEach(el=>el.addEventListener('input',()=>{
    const i=+el.dataset.i; fileMeta[i].chapter=parseInt(el.value,10)||1; syncMeta(); render();
  }));
  metaBody.querySelectorAll('.metaCategory').forEach(el=>el.addEventListener('input',()=>{
    const i=+el.dataset.i; fileMeta[i].category=el.value; syncMeta(); render();
  }));
}
function syncMeta(){
  parsed.forEach(q=>{
    const m=fileMeta.find(x=>x.name===q.source);
    if(m){ q.chapter=m.chapter; q.category=m.category; }
  });
}

function validCore(q){
 const n=q.answers.filter(Boolean).length;
 return !!q.question && n>=2 && n<=4 && q.answers.slice(0,n).every(Boolean) && q.answers.slice(n).every(x=>!x) && Number.isInteger(q.correct) && q.correct>=0 && q.correct<n;
}
function render(){
  filesEl.innerHTML='';
  const sourceNames=[...new Set(fileMeta.map(x=>x.name))];
  if(!sourceNames.length) filesEl.innerHTML='<li class="small">Δεν έχουν επιλεγεί αρχεία.</li>';
  sourceNames.forEach(n=>{const li=document.createElement('li');li.textContent=n;filesEl.appendChild(li)});

  tbody.innerHTML='';
  let problems=0;
  parsed.forEach((q,i)=>{
    const missing=[];
    if(!q.question)missing.push('question');
    const answerCount=q.answers.filter(Boolean).length;
    const contiguous=q.answers.slice(0,answerCount).every(Boolean) &&
                     q.answers.slice(answerCount).every(x=>!x);
    if(answerCount<2 || answerCount>4 || !contiguous)missing.push('answers');
    if(!Number.isInteger(q.correct) || q.correct<0 || q.correct>=answerCount)missing.push('correct');
    
    if(!['easy','medium','hard'].includes(q.difficulty))missing.push('difficulty');
    if(!q.explanation)missing.push('explanation');
    if(missing.length)problems++;
    const tr=document.createElement('tr');
    const shownId=(parseInt(startIdEl.value,10)||1)+i;
    tr.innerHTML=`<td>${shownId}</td><td>${q.chapter}</td><td>${html(q.question)}</td>
      <td>${q.difficulty || '—'}</td><td>${q.correct===null?'—':q.correct}</td>
      <td>${missing.length?'⚠ '+missing.join(', '):'✓'}</td>`;
    QuizImages.append(tr.cells[2], q);
    if (q.image) {
      const label = document.createElement('label');
      label.textContent = 'Περιγραφή εικόνας (εναλλακτικό κείμενο)';
      const input = document.createElement('input');
      input.type = 'text'; input.value = q.imageAlt || '';
      input.addEventListener('input', () => { q.imageAlt = input.value; const img=tr.cells[2].querySelector('img'); if(img) img.alt=input.value || 'Εικόνα της ερώτησης — δεν παρέχεται περιγραφή.'; });
      label.appendChild(input); tr.cells[2].appendChild(label);
    }
    tbody.appendChild(tr);
  });
  if(!parsed.length)tbody.innerHTML='<tr><td colspan="6" class="small">Δεν υπάρχει προεπισκόπηση.</td></tr>';

  if(parsed.length){
    summary.className='status '+(problems?'warn':'ok');
    summary.textContent=`Βρέθηκαν ${parsed.length} ερωτήσεις. ${problems?`Χρειάζονται έλεγχο: ${problems}.`:'Δεν βρέθηκαν ελλείψεις.'}`;
    downloadBtn.disabled = !parsed.every(validCore);
	xmlBtn.disabled = !parsed.every(validCore);
  }else{
    if(fileMeta.length){
        summary.className='status warn';
        summary.textContent=
            'Δεν αναγνωρίστηκαν ερωτήσεις στα επιλεγμένα αρχεία DOCX. ' +
            'Ελέγξτε τη μορφοποίηση των ερωτήσεων σύμφωνα με το πρότυπο.';
    }else{
        summary.className='status';
        summary.textContent='Περιμένω αρχεία DOCX.';
    }

    downloadBtn.disabled=true;
    xmlBtn.disabled=true;
}
}

function convertMathJax(text) {
    if (!text) return '';

    // Preserve explicit MathJax delimiters; balance legacy square brackets.
    let result = '';
    for (let i = 0; i < text.length;) {
        if (text[i] === '\\') {
            const close = text[i + 1] === '(' ? '\\)' :
                          text[i + 1] === '[' ? '\\]' : null;
            if (close) {
                let end = i + 2;
                while (end < text.length && !text.startsWith(close, end)) {
                    end += text[end] === '\\' ? 2 : 1;
                }
                if (end < text.length) {
                    result += text.slice(i, end + 2);
                    i = end + 2;
                    continue;
                }
                return result + text.slice(i);
            }
            result += text.slice(i, i + 2);
            i += 2;
            continue;
        }
        if (text[i] !== '[') {
            result += text[i++];
            continue;
        }
        let depth = 1, end = i + 1;
        for (; end < text.length; end++) {
            if (text[end] === '\\' && /[\[\]\\]/.test(text[end + 1] || '')) {
                end++;
                continue;
            }
            if (text[end] === '[') depth++;
            if (text[end] === ']' && --depth === 0) break;
        }
        if (depth !== 0) return result + text.slice(i);
        const formula = text.slice(i + 1, end);
        result += formula ? `\\(\\displaystyle ${formula}\\)` : '[]';
        i = end + 1;
    }
    return result;
}


function makeJSON() {
    const reference = referenceEl.value.trim() || 'QuizLearn';
    const startId = parseInt(startIdEl.value, 10) || 1;

    const questions = parsed.map((q, i) => ({
        id: startId + i,
        category: q.category,
        difficulty: q.difficulty,
        type: "multiple",
        question: convertMathJax(q.question),
        answers: q.answers.filter(Boolean).map(convertMathJax),
        correct: q.correct,
        hint: convertMathJax(q.hint),
        explanation: convertMathJax(q.explanation),
        tags: [q.category],
        image: q.image || null,
        imageAlt: q.imageAlt || "",
        reference: reference,
        chapter: q.chapter,
        favorite: false
    }));

    return JSON.stringify(questions, null, 2);
}




picker.addEventListener('change', async e => {

    const fs = [...e.target.files].sort(
        (a, b) => a.name.localeCompare(
            b.name, 'el', { numeric: true }
        )
    );

    // Επιτρέπει την επανεπιλογή αρχείων.
    picker.value = '';

    if (!fs.length) return;

    if (typeof mammoth === 'undefined') {

        await UI.error(
            'Δεν φορτώθηκε η βιβλιοθήκη ανάγνωσης DOCX.',
            {
                title: 'Σφάλμα φόρτωσης βιβλιοθήκης',
                returnFocus: pickerBtn
            }
        );

        return;
    }

    let addedFiles = 0;
    let addedQuestions = 0;

    const duplicates = [];
    const failedFiles = [];
    const emptyFiles = [];

    pickerBtn.disabled = true;
    clearBtn.disabled = true;
    downloadBtn.disabled = true;
    xmlBtn.disabled = true;

    summary.className = 'status';
    summary.textContent = 'Γίνεται ανάγνωση των DOCX...';

    try {

        for (const file of fs) {

            const exists = fileMeta.some(
                m => m.name === file.name
            );

            if (exists) {
                duplicates.push(file.name);
                continue;
            }

            try {

                const chapter = Math.max(
                    0,
                    ...fileMeta.map(
                        m => Number(m.chapter) || 0
                    )
                ) + 1;

                const qs = await readDocx(file, chapter);

                if (!qs.length) {
                    emptyFiles.push(file.name);
                    continue;
                }

                parsed.push(...qs);

                fileMeta.push({
                    name: file.name,
                    chapter: chapter,
                    category: qs[0].category,
                    count: qs.length
                });

                addedFiles++;
                addedQuestions += qs.length;

            } catch (err) {

                console.error(err);

                failedFiles.push(file.name + ": " + err.message);
            }
        }

    } finally {

        pickerBtn.disabled = false;
        clearBtn.disabled = false;

        syncMeta();
        renderMeta();
        render();
    }

    const invalidCount = parsed.filter(
        q => !validCore(q)
    ).length;

    let message =
        `Νέα αρχεία: ${addedFiles}\n` +
        `Νέες ερωτήσεις: ${addedQuestions}\n\n` +
        `Σύνολο αρχείων: ${fileMeta.length}\n` +
        `Σύνολο ερωτήσεων: ${parsed.length}`;

    if (duplicates.length) {

        message +=
            '\n\nΑρχεία που υπάρχουν ήδη:\n' +
            duplicates.join('\n');
    }

    if (emptyFiles.length) {

        message +=
            '\n\nΑρχεία χωρίς αναγνωρίσιμες ερωτήσεις:\n' +
            emptyFiles.join('\n');
    }

    if (failedFiles.length) {

        message +=
            '\n\nΑποτυχία ανάγνωσης αρχείων:\n' +
            failedFiles.join('\n');
    }

    if (invalidCount > 0) {

        message +=
            `\n\nΜη έγκυρες ερωτήσεις: ${invalidCount}.\n` +
            'Διορθώστε τις ελλείψεις πριν από την εξαγωγή.';
    }

    if (failedFiles.length === fs.length) {

        await UI.error(message, {
            title: 'Αποτυχία ανάγνωσης DOCX',
            returnFocus: pickerBtn
        });

    } else if (
        duplicates.length ||
        emptyFiles.length ||
        failedFiles.length ||
        invalidCount
    ) {

        await UI.warning(message, {
            title: 'Ολοκλήρωση με παρατηρήσεις',
            returnFocus: pickerBtn
        });

    } else {

        await UI.success(message, {
            title: 'Επιτυχής προσθήκη DOCX',
            returnFocus: pickerBtn
        });
    }

});

clearBtn.addEventListener('click',()=>{picker.value='';parsed=[];fileMeta=[];renderMeta();render()});
startIdEl.addEventListener('input',render);



downloadBtn.addEventListener('click', async () => {

    if (!parsed.length || !parsed.every(validCore)) {

        await UI.warning(
            'Η εξαγωγή δεν επιτρέπεται.\n\n' +
            'Διορθώστε τις μη έγκυρες ερωτήσεις.',
            {
                title: 'Μη επιτρεπτή εξαγωγή',
                returnFocus: downloadBtn
            }
        );

        return;
    }

    const enteredName = await UI.showPrompt(
        'Πώς θέλεις να ονομάσεις το αρχείο JSON;',
        {
            title: 'Δημιουργία αρχείου JSON',
            inputLabel: 'Όνομα αρχείου',
            defaultValue: 'questions-generated',
            okText: 'Δημιουργία',
            returnFocus: downloadBtn
        }
    );

    if (enteredName === null) return;

    let fileName = enteredName
        .trim()
        .replace(/\.json$/i, '')
        .trim();

    if (!fileName) {

        await UI.warning(
            'Πληκτρολόγησε ένα όνομα αρχείου.',
            {
                title: 'Μη έγκυρο όνομα αρχείου',
                returnFocus: downloadBtn
            }
        );

        return;
    }

    // Αποφυγή μη επιτρεπτών χαρακτήρων.
    fileName = fileName.replace(
        /[<>:\"/\\|?*\x00-\x1F]/g, '_'
    ) + '.json';

    try {

        const blob = new Blob(
            [makeJSON()],
            { type: 'application/json;charset=utf-8' }
        );

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');

        a.href = url;
        a.download = fileName;

        document.body.appendChild(a);

        try {
            a.click();
        } finally {
            a.remove();

            setTimeout(
                () => URL.revokeObjectURL(url),
                1000
            );
        }

        summary.textContent =
            `Δημιουργήθηκε το αρχείο ${fileName}. ` +
            'Ξεκίνησε η λήψη του.';

        await UI.success(
            `Αρχείο: ${fileName}\n` +
            `Ερωτήσεις: ${parsed.length}\n\n` +
            'Ξεκίνησε η λήψη του αρχείου.',
            {
                title: 'Επιτυχής δημιουργία JSON',
                returnFocus: downloadBtn
            }
        );

    } catch (err) {

        console.error(err);

        await UI.error(
            'Δεν ήταν δυνατή η εξαγωγή JSON.\n\n' +
            err.message,
            {
                title: 'Σφάλμα εξαγωγής JSON',
                returnFocus: downloadBtn
            }
        );
    }

});


xmlBtn.addEventListener('click', async () => {

    if (!parsed.length || !parsed.every(validCore)) {

        await UI.warning(
            'Η εξαγωγή δεν επιτρέπεται.\n\n' +
            'Διορθώστε τις μη έγκυρες ερωτήσεις.',
            {
                title: 'Μη επιτρεπτή εξαγωγή',
                returnFocus: xmlBtn
            }
        );

        return;
    }

    const enteredName = await UI.showPrompt(
        'Πώς θέλεις να ονομάσεις το αρχείο XML;',
        {
            title: 'Δημιουργία XML για Open eClass',
            inputLabel: 'Όνομα αρχείου',
            defaultValue: 'questions-generated',
            okText: 'Συνέχεια',
            returnFocus: xmlBtn
        }
    );

    if (enteredName === null) return;

    let fileName = enteredName
        .trim()
        .replace(/\.xml$/i, '')
        .trim();

    if (!fileName) {

        await UI.warning(
            'Πληκτρολόγησε ένα όνομα αρχείου.',
            {
                title: 'Μη έγκυρο όνομα αρχείου',
                returnFocus: xmlBtn
            }
        );

        return;
    }

    fileName = fileName.replace(
        /[<>:\"/\\|?*\x00-\x1F]/g, '_'
    );

    try {

        await QuizQTI.download(
            JSON.parse(makeJSON()),
            fileName
        );

    } catch (err) {

        console.error(err);

        await UI.error(
            'Δεν ήταν δυνατή η εξαγωγή XML.\n\n' +
            err.message,
            {
                title: 'Σφάλμα εξαγωγής XML',
                returnFocus: xmlBtn
            }
        );
    }

});


render();
