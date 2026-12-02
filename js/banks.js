
const QuizBanks = {
    dbName: "QuizLearnDB",
    storeName: "banks",

    open() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, 1);

            request.onupgradeneeded = () => {
                const db = request.result;

                if (!db.objectStoreNames.contains(this.storeName)) {
                    db.createObjectStore(this.storeName, {
                        keyPath: "id"
                    });
                }
            };

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    },

    async save(name, questions) {
        if (!name || !Array.isArray(questions)) {
            throw new Error("Μη έγκυρη τράπεζα ερωτήσεων");
        }

        const db = await this.open();

        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.storeName, "readwrite");
            const store = tx.objectStore(this.storeName);

            const bank = {
                id: crypto.randomUUID(),
                name: name.trim(),
                questions,
                createdAt: new Date().toISOString()
            };

            store.put(bank);

            tx.oncomplete = () => {
                db.close();
                resolve(bank);
            };

            tx.onerror = () => {
                db.close();
                reject(tx.error);
            };
        });
    },

    async getAll() {
        const db = await this.open();

        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.storeName, "readonly");
            const request = tx.objectStore(this.storeName).getAll();

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);

            tx.oncomplete = () => db.close();
        });
    },
	
	
	async rename(id, newName) {

		const name = newName.trim();

		if (!name) {
			throw new Error("Το όνομα δεν μπορεί να είναι κενό.");
		}

		const db = await this.open();

		return new Promise((resolve, reject) => {

			const tx = db.transaction(
				this.storeName,
				"readwrite"
			);

			const store = tx.objectStore(this.storeName);
			const request = store.get(id);

			request.onsuccess = () => {

				const bank = request.result;

				if (!bank) {
					tx.abort();
					return;
				}

				bank.name = name;
				store.put(bank);

			};

			tx.oncomplete = () => {
				db.close();
				resolve();
			};

			tx.onabort = () => {
				db.close();
				reject(new Error("Η μετονομασία απέτυχε."));
			};

			tx.onerror = () => {
				db.close();
				reject(tx.error);
			};

		});
	},

	
	async delete(id) {
		const db = await this.open();

		return new Promise((resolve, reject) => {

			const tx = db.transaction(
				this.storeName,
				"readwrite"
			);

			tx.objectStore(this.storeName).delete(id);

			tx.oncomplete = () => {
				db.close();
				resolve();
			};

			tx.onerror = () => {
				db.close();
				reject(tx.error);
			};

		});
	},


    exportJSON(bank) {
        const data = JSON.stringify(bank.questions, null, 2);

        const blob = new Blob([data], {
            type: "application/json"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `${bank.name}.json`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
};


async function showMyBanks() {
    const section = document.getElementById("myBanksPanel");
	const list = document.getElementById("myBanksList");

    if (!section || !list) {
        console.error("Δεν βρέθηκε η ενότητα τραπεζών.");
        return;
    }

    section.hidden = false;
    list.replaceChildren();

    try {
        const banks = await QuizBanks.getAll();

        if (banks.length === 0) {
            list.textContent = "Δεν υπάρχουν αποθηκευμένες τράπεζες.";
            return;
        }

        banks.forEach(bank => {
            const card = document.createElement("div");
            card.className = "bank-card";

            const title = document.createElement("h3");
            title.textContent = bank.name;

            const count = document.createElement("p");
            count.textContent =
                `${bank.questions.length} ερωτήσεις`;
	
            const openBtn = document.createElement("button");
			const activeBankId =
			localStorage.getItem("quizlearn_active_bank");

			const isActiveBank = activeBankId === bank.id;

			openBtn.textContent = isActiveBank
				? "✓ Ενεργή"
				: "▶️ Ενεργοποίηση";

			openBtn.disabled = isActiveBank;
			openBtn.type = "button";
			openBtn.className = "secondaryButton";
					
			openBtn.addEventListener("click", async () => {

				try {
					if (!Array.isArray(bank.questions) ||
						bank.questions.length === 0) {
						throw new Error("Η τράπεζα δεν περιέχει ερωτήσεις.");
					}

					if (!window.quiz) {
						throw new Error("Δεν έχει αρχικοποιηθεί το Quiz.");
					}

					// Ενεργοποίηση της επιλεγμένης τράπεζας
					window.QUESTIONS = [...bank.questions];
					window.quiz.originalQuestions = [...bank.questions];
					window.quiz.questions = [...bank.questions];
					
					// Αποθήκευση της ενεργής προσωπικής τράπεζας
						localStorage.setItem("quizlearn_active_bank", bank.id);
						Storage.setFavoritesBank(bank.id);

					// Ενημέρωση ονόματος ενεργής τράπεζας
					const activeFile =
						document.getElementById("activeQuestionsFile");

					if (activeFile) {
						activeFile.textContent = bank.name;
						activeFile.title = bank.name;
					}

					// Κλείσιμο της διαχείρισης
					const panel =
						document.getElementById("myBanksPanel");

					if (panel) {
						panel.hidden = true;
					}

					const manageButton =
						document.getElementById("openMyBanksBtn");

					if (manageButton) {
						manageButton.textContent = "📂 Διαχείριση";
					}

					await UI.success(
						`Η τράπεζα "${bank.name}" ενεργοποιήθηκε.\n\n` +
						`Ερωτήσεις: ${bank.questions.length}`,
						{
							title: "Ενεργοποίηση τράπεζας",
							returnFocus: manageButton
						}
					);

					} catch (error) {

						console.error("Σφάλμα ανοίγματος τράπεζας:", error);

						await UI.error(error.message, {
							title: "Σφάλμα ενεργοποίησης τράπεζας"
						});

					}

			});

			
			const exportBtn = document.createElement("button");
            exportBtn.textContent = "Εξαγωγή JSON";
            exportBtn.type = "button";

            exportBtn.addEventListener("click", async () => {

				try {

					QuizBanks.exportJSON(bank);

					await UI.success(
						`Δημιουργήθηκε το αρχείο "${bank.name}.json".\n\n` +
						`Ερωτήσεις: ${bank.questions.length}\n` +
						"Ξεκίνησε η λήψη του αρχείου.",
						{
							title: "Επιτυχής εξαγωγή JSON",
							returnFocus: exportBtn
						}
					);

				} catch (error) {

					console.error("Σφάλμα εξαγωγής JSON:", error);

					await UI.error(error.message, {
						title: "Σφάλμα εξαγωγής JSON",
						returnFocus: exportBtn
					});

				}

			});       
			
			const qtiBtn = document.createElement("button");
            qtiBtn.type = "button";
            qtiBtn.className = "secondaryButton";
            qtiBtn.textContent = "Εξαγωγή για Open eClass (.xml)";
            qtiBtn.addEventListener("click", () => QuizQTI.download(bank.questions, bank.name));

            const deleteBtn = document.createElement("button");

			deleteBtn.textContent = "🗑️ Διαγραφή";
			deleteBtn.type = "button";
			deleteBtn.className = "secondaryButton";

			deleteBtn.addEventListener("click", async () => {

				const confirmed = await UI.showConfirm(
					`Θέλεις να διαγράψεις την τράπεζα "${bank.name}";\n\n` +
					`Η διαγραφή είναι οριστική.`,
					{
						title: "Διαγραφή τράπεζας",
						returnFocus: deleteBtn
					}
				);

				if (!confirmed) return;

				try {

					await QuizBanks.delete(bank.id);

					localStorage.removeItem(`favorites:${bank.id}`);

					const activeBankId =
						localStorage.getItem("quizlearn_active_bank");

					if (activeBankId === bank.id) {

						localStorage.removeItem("quizlearn_active_bank");

						await UI.success(
							`Η ενεργή τράπεζα "${bank.name}" διαγράφηκε.\n\n` +
							`Η εφαρμογή θα επανεκκινήσει για να επιλέξεις άλλη τράπεζα.`,
							{ title: "Διαγραφή ενεργής τράπεζας" }
						);

						window.location.reload();

						return;

					}

					// Ανανέωση της λίστας
					await showMyBanks();

					await UI.success(
						`Η τράπεζα "${bank.name}" διαγράφηκε.`,
						{
							title: "Επιτυχής διαγραφή",
							returnFocus: document.getElementById("openMyBanksBtn")
						}
					);

				} catch (error) {

					console.error("Σφάλμα διαγραφής:", error);

					await UI.error(
						"Δεν ήταν δυνατή η διαγραφή της τράπεζας.",
						{
							title: "Σφάλμα διαγραφής",
							returnFocus: document.getElementById("openMyBanksBtn")
						}
					);

				}

			});
			
			const renameBtn = document.createElement("button");

			renameBtn.textContent = "✏️ Μετονομασία";
			renameBtn.type = "button";
			renameBtn.className = "secondaryButton";

			renameBtn.addEventListener("click", async () => {

				const newName = await UI.showPrompt(
					"Δώσε το νέο όνομα της τράπεζας:",
					{
						title: "Μετονομασία τράπεζας",
						defaultValue: bank.name,
						okText: "Μετονομασία",
						returnFocus: renameBtn
					}
				);

				if (newName === null) return;

				const trimmedName = newName.trim();

				if (!trimmedName) {

					await UI.warning(
						"Το όνομα δεν μπορεί να είναι κενό.",
						{
							title: "Μη έγκυρο όνομα",
							returnFocus: renameBtn
						}
					);

					return;

				}

				if (trimmedName === bank.name) return;

				try {

					const banks = await QuizBanks.getAll();

					const duplicate = banks.some(item =>
						item.id !== bank.id &&
						item.name.toLowerCase() === trimmedName.toLowerCase()
					);

					if (duplicate) {

						await UI.warning(
							"Υπάρχει ήδη τράπεζα με αυτό το όνομα.",
							{
								title: "Διπλότυπο όνομα τράπεζας",
								returnFocus: renameBtn
							}
						);

						return;

					}

					await QuizBanks.rename(bank.id, trimmedName);

					// Ενημέρωση του ονόματος της ενεργής τράπεζας

					const activeBankId =
						localStorage.getItem("quizlearn_active_bank");

					if (activeBankId === bank.id) {

						const activeFile =
							document.getElementById("activeQuestionsFile");

						if (activeFile) {

							activeFile.textContent = trimmedName;
							activeFile.title = trimmedName;

						}

					}

					// Ανανέωση της λίστας τραπεζών

					await showMyBanks();

					await UI.success(
						`Η τράπεζα μετονομάστηκε σε "${trimmedName}".`,
						{
							title: "Επιτυχής μετονομασία",
							returnFocus: document.getElementById(
								"openMyBanksBtn"
							)
						}
					);

				} catch (error) {

					console.error("Σφάλμα μετονομασίας:", error);

					await UI.error(
						"Η μετονομασία απέτυχε: " + error.message,
						{
							title: "Σφάλμα μετονομασίας",
							returnFocus: document.getElementById(
								"openMyBanksBtn"
							)
						}
					);

				}

			});		
			
			const bankActions = document.createElement("div");
			bankActions.className = "bank-actions";

			exportBtn.className = "secondaryButton";

			bankActions.append(
				openBtn,
				renameBtn,
				exportBtn,
                qtiBtn,
				deleteBtn
			);

			card.append(
				title,
				count,
				bankActions
			);

			
            list.appendChild(card);
        });

		} catch (error) {

			console.error("Σφάλμα φόρτωσης τραπεζών:", error);

			list.textContent = "Σφάλμα φόρτωσης τραπεζών.";

			await UI.error(
				"Δεν ήταν δυνατή η φόρτωση των αποθηκευμένων τραπεζών.",
				{
					title: "Σφάλμα φόρτωσης τραπεζών",
					returnFocus: document.getElementById(
						"openMyBanksBtn"
					)
				}
			);

		}
}


document.addEventListener("DOMContentLoaded", () => {

    const button = document.getElementById("openMyBanksBtn");
    const panel = document.getElementById("myBanksPanel");

    if (!button || !panel) {
        console.error("Δεν βρέθηκαν τα στοιχεία διαχείρισης τραπεζών.");
        return;
    }

    button.addEventListener("click", async () => {

        if (!panel.hidden) {
            panel.hidden = true;
            button.textContent = "📂 Διαχείριση";
            return;
        }

        panel.hidden = false;
        button.textContent = "✖ Κλείσιμο";

        await showMyBanks();

    });

});


async function restoreActiveBank() {
    const bankId = localStorage.getItem("quizlearn_active_bank");

    if (!bankId) return;

    try {
        const banks = await QuizBanks.getAll();
        const bank = banks.find(item => item.id === bankId);

        if (!bank) {
            localStorage.removeItem("quizlearn_active_bank");
            return;
        }

        if (!Array.isArray(bank.questions) ||
            bank.questions.length === 0) {
            throw new Error("Η τράπεζα δεν περιέχει ερωτήσεις.");
        }

        if (!window.quiz) {
            throw new Error("Το Quiz δεν έχει αρχικοποιηθεί.");
        }

        window.QUESTIONS = [...bank.questions];
        window.quiz.originalQuestions = [...bank.questions];
        window.quiz.questions = [...bank.questions];
		
		Storage.setFavoritesBank(bank.id);

        const activeFile =
            document.getElementById("activeQuestionsFile");

        if (activeFile) {
            activeFile.textContent = bank.name;
            activeFile.title = bank.name;
        }

        console.log(
            `Επαναφέρθηκε η τράπεζα: ${bank.name}`
        );

    } catch (error) {
        console.error("Σφάλμα επαναφοράς τράπεζας:", error);
    }
}

