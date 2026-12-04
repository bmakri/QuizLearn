/* =====================================================
   QuizLearn
   app.js
   Bootstrap εφαρμογής
===================================================== */

document.addEventListener("DOMContentLoaded", async () => {

    console.clear();

    console.log("====================================");
    console.log(" QuizLearn");
    console.log("====================================");

    // Επιλογή τράπεζας πριν από την αρχικοποίηση
    const selected = await chooseStartupBank();
	window.QUESTIONS = selected.questions;
	Storage.setFavoritesBank(selected.favoritesId);
    if (selected.id) {
        localStorage.setItem("quizlearn_active_bank", selected.id);
    } else {
        localStorage.removeItem("quizlearn_active_bank");
    }
    const activeLabel = document.getElementById("activeQuestionsFile");
    if (activeLabel) {
        activeLabel.textContent = selected.name;
        activeLabel.title = selected.name;
    }
    window.quiz = new QuizEngine();
    window.quiz.init();
    console.log("Ενεργή τράπεζα:", selected.name, selected.questions.length);

    // Dashboard

    updateDashboard();

    // ==========================================
    // Settings
    // ==========================================

    const settings =
        Storage.getSettings();

    const shuffleQuestionsSetting =
        document.getElementById(
            "shuffleQuestionsSetting"
        );

    if (shuffleQuestionsSetting) {

        // Φόρτωση αποθηκευμένης επιλογής

        shuffleQuestionsSetting.checked =
            settings.shuffleQuestions ?? true;

        // Αποθήκευση όταν αλλάζει το switch

        shuffleQuestionsSetting.addEventListener(
            "change",
            () => {

                const currentSettings =
                    Storage.getSettings();

                currentSettings.shuffleQuestions =
                    shuffleQuestionsSetting.checked;

                Storage.saveSettings(
                    currentSettings
                );

            }
        );

    }

    const shuffleAnswersSetting =
        document.getElementById(
            "shuffleAnswersSetting"
        );

    if (shuffleAnswersSetting) {

        // Φόρτωση αποθηκευμένης επιλογής

        shuffleAnswersSetting.checked =
            settings.shuffleAnswers ?? false;

        // Αποθήκευση όταν αλλάζει το switch

        shuffleAnswersSetting.addEventListener(
            "change",
            () => {

                const currentSettings =
                    Storage.getSettings();

                currentSettings.shuffleAnswers =
                    shuffleAnswersSetting.checked;

                Storage.saveSettings(
                    currentSettings
                );

            }
        );

    }

    const soundsSetting =
        document.getElementById(
            "soundsSetting"
        );

    if (soundsSetting) {

        // Φόρτωση αποθηκευμένης επιλογής

        soundsSetting.checked =
            settings.sounds ?? true;

        // Αποθήκευση όταν αλλάζει το switch

        soundsSetting.addEventListener(
            "change",
            () => {

                const currentSettings =
                    Storage.getSettings();

                currentSettings.sounds =
                    soundsSetting.checked;

                Storage.saveSettings(
                    currentSettings
                );

            }
        );

    }

    const timerSetting =
        document.getElementById(
            "timerSetting"
        );

    if (timerSetting) {

        // Φόρτωση αποθηκευμένης επιλογής

        timerSetting.checked =
            settings.timer ?? true;

        // Αποθήκευση όταν αλλάζει το switch

        timerSetting.addEventListener(
            "change",
            () => {

                const currentSettings =
                    Storage.getSettings();

                currentSettings.timer =
                    timerSetting.checked;

                Storage.saveSettings(
                    currentSettings
                );

            }
        );

    }

    // ==========================================
    // Ρυθμίσεις Εξέτασης
    // ==========================================

    const examQuestionCountSetting =
        document.getElementById(
            "examQuestionCountSetting"
        );

    const examRequiredAnswersSetting =
        document.getElementById(
            "examRequiredAnswersSetting"
        );

    const examMaxSkipsValue =
        document.getElementById(
            "examMaxSkipsValue"
        );

    // Προεπιλεγμένες / αποθηκευμένες τιμές

    const savedExamQuestionCount =
        settings.examQuestionCount ?? 48;

    const savedExamRequiredAnswers =
        settings.examRequiredAnswers ?? 42;

    if (examQuestionCountSetting) {
        examQuestionCountSetting.value =
            savedExamQuestionCount;
    }

    if (examRequiredAnswersSetting) {
        examRequiredAnswersSetting.value =
            savedExamRequiredAnswers;
    }

    // Ενημέρωση ρυθμίσεων εξέτασης

    function updateExamSettings() {

        if (
            !examQuestionCountSetting ||
            !examRequiredAnswersSetting
        ) return;

        let questionCount =
            parseInt(examQuestionCountSetting.value, 10);

        let requiredAnswers =
            parseInt(examRequiredAnswersSetting.value, 10);

        if (!Number.isFinite(questionCount) || questionCount < 1) {
            questionCount = 48;
        }

        if (!Number.isFinite(requiredAnswers) || requiredAnswers < 1) {
            requiredAnswers = 42;
        }

        // Οι υποχρεωτικές δεν μπορούν να είναι
        // περισσότερες από το σύνολο των ερωτήσεων

        if (requiredAnswers > questionCount) {
            requiredAnswers = questionCount;
        }

        examQuestionCountSetting.value =
            questionCount;

        examRequiredAnswersSetting.value =
            requiredAnswers;

        const maxSkips =
            questionCount - requiredAnswers;

        if (examMaxSkipsValue) {
            examMaxSkipsValue.textContent =
                maxSkips;
        }

        const currentSettings =
            Storage.getSettings();

        currentSettings.examQuestionCount =
            questionCount;

        currentSettings.examRequiredAnswers =
            requiredAnswers;

        Storage.saveSettings(
            currentSettings
        );

    }

    // Αρχική εμφάνιση παραλείψεων

    if (examMaxSkipsValue) {
        examMaxSkipsValue.textContent =
            savedExamQuestionCount -
            savedExamRequiredAnswers;
    }

    // Αποθήκευση όταν αλλάζουν οι τιμές

    examQuestionCountSetting?.addEventListener(
        "input",
        updateExamSettings
    );

    examRequiredAnswersSetting?.addEventListener(
        "input",
        updateExamSettings
    );

    // ==========================================
    // Επιλογή εξωτερικού αρχείου ερωτήσεων
    // ==========================================

    const selectQuestionsFileBtn =
        document.getElementById(
            "selectQuestionsFileBtn"
        );

    const questionsFileInput =
        document.getElementById(
            "questionsFileInput"
        );

    const activeQuestionsFile =
        document.getElementById(
            "activeQuestionsFile"
        );

    if (selectQuestionsFileBtn && questionsFileInput) {

        selectQuestionsFileBtn.addEventListener(
            "click",
            () => {
                questionsFileInput.click();
            }
        );

        questionsFileInput.addEventListener(
            "change",
            async () => {

                const file = questionsFileInput.files[0];

                if (!file) return;

                if (!/\.(json|xml)$/i.test(file.name)) {

                    await UI.warning(
						"Παρακαλώ επιλέξτε αρχείο .json ή .xml"
					);

                    questionsFileInput.value = "";

                    return;
                }

                try {

                    const text = await file.text();

                    const isXML =
                        /\.xml$/i.test(file.name);

                    const result =
                        isXML ? QuizQTI.parse(text) : null;

                    const importedQuestions =
                        isXML
                            ? result.questions
                            : JSON.parse(text);

                    if (isXML) {

                        const report =
                            `Ερωτήσεις XML: ${result.total}\n` +
                            `Συμβατές: ${importedQuestions.length}\n` +
                            `Παραλείψεις: ${result.total - importedQuestions.length}\n` +
                            `Η δυσκολία ορίζεται ως μέτρια.\n` +
                            result.warnings.join("\n");

                        if (!importedQuestions.length) {
                            throw new Error(report);
                        }

                        if (!(await UI.showConfirm(
							report + "\n\nΣυνέχεια στην αποθήκευση;",
							{ title: "Αναφορά συμβατότητας XML" }
						))) {
							questionsFileInput.value = "";
								return;
						}
					}

					validateQuestions(importedQuestions);

                    const saveBank = await UI.showConfirm(
						`Το αρχείο "${file.name}" περιέχει ` +
						`${importedQuestions.length} ερωτήσεις.\n\n` +
						`Θέλεις να αποθηκευτεί στις «Τράπεζές μου»;`,
						{ title: "Αποθήκευση τράπεζας" }
					);

                    let savedBank = null;
                    if (saveBank) {

                        const bankName =
                            file.name.replace(/\.(json|xml)$/i, "");

                        const existingBanks =
                            await QuizBanks.getAll();

                        const duplicateBank =
                            existingBanks.find(
                                bank =>
                                    bank.name.toLowerCase() ===
                                    bankName.toLowerCase()
                            );

                        if (duplicateBank) {

							const createCopy = await UI.showConfirm(
								`Υπάρχει ήδη τράπεζα με όνομα "${bankName}".\n\n` +
								`Θέλεις να δημιουργήσεις δεύτερη τράπεζα με το ίδιο όνομα;`,
								{ title: "Διπλότυπη τράπεζα" }
							);

							if (!createCopy) {

								await UI.info(
									"Η αποθήκευση ακυρώθηκε."
								);

								questionsFileInput.value = "";

								return;

							}

						}
						
                        savedBank = await QuizBanks.save(
                            bankName,
                            importedQuestions
                        );

                        if (!document.getElementById("myBanksPanel").hidden) {
                            await showMyBanks();
                        }

                        console.log(
                            `Αποθηκεύτηκε η τράπεζα: ${bankName}`
                        );

                    }

                    console.log(
                        `Ελέγχθηκε το αρχείο ${file.name} - ${importedQuestions.length} ερωτήσεις`
                    );

                    if (saveBank) {

                    await UI.success(
                        `Η τράπεζα «${savedBank.name}» αποθηκεύτηκε επιτυχώς.\n\n` +
                        `Ερωτήσεις: ${savedBank.questions.length}`
                    );
                    if (await confirmBankActivation(savedBank)) {
                        activateSavedBank(savedBank);
                        if (!document.getElementById("myBanksPanel").hidden) {
                            await showMyBanks();
                        }
                    }

					} else {

						await UI.info(
							`Το αρχείο "${file.name}" ελέγχθηκε, αλλά δεν αποθηκεύτηκε.\n\n` +
							`Η ενεργή τράπεζα δεν άλλαξε.`,
							{ title: "Ολοκλήρωση ελέγχου" }
						);

					}

                    questionsFileInput.value = "";

                } catch (error) {

                    console.error(
                        "Σφάλμα φόρτωσης αρχείου:",
                        error
                    );

                    await UI.showImportError(
						"Η εισαγωγή ή η αποθήκευση του αρχείου απέτυχε.\n\n" +
						error.message
					);

                    questionsFileInput.value = "";

                }

            }
        );

    }

    // ==========================================
    // Δημιουργία Quiz
    // ==========================================

    const createQuizBtn =
        document.getElementById(
            "createQuizBtn"
        );

    if (createQuizBtn) {

        createQuizBtn.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(".screen")
                    .forEach(screen => {

                        screen.classList.add("hidden");
                        screen.classList.remove("active");

                    });

                const generatorScreen =
                    document.getElementById(
                        "generatorScreen"
                    );

                if (generatorScreen) {

                    generatorScreen.classList.remove("hidden");
                    generatorScreen.classList.add("active");

                }

            }
        );

    }

    // ==========================================
    // Επιστροφή από Δημιουργία Quiz στις Ρυθμίσεις
    // ==========================================

    const backToSettingsBtn =
        document.getElementById(
            "backToSettingsBtn"
        );

    if (backToSettingsBtn) {

        backToSettingsBtn.addEventListener(
            "click",
            () => {

                UI.showSettings();

            }
        );

    }

 

    // ==========================================
    // Επαναφορά προόδου
    // ==========================================

    const resetProgressBtn =
        document.getElementById(
            "resetProgressBtn"
        );

    if (resetProgressBtn) {

		resetProgressBtn.addEventListener(
			"click",
			async () => {

				const ok = await UI.showConfirm(
					"Θέλεις να διαγράψεις όλα τα αποθηκευμένα στατιστικά και την πρόοδό σου;",
					{ title: "Επαναφορά προόδου" }
				);

				if (!ok) return;

				Storage.reset();

				updateDashboard();

				await UI.success(
					"Η πρόοδος και τα στατιστικά διαγράφηκαν."
				);

			}
		);

	}

    // ==========================================
    // Σύνδεση συμβάντων διεπαφής
    // ==========================================

    UI.bindEvents({

        
		onStudy() {

			window.quiz.quizMode = "study";

			window.quiz.restartQuiz();

		},


        onExam() {

            window.quiz.startExam();

        },

        onRandom() {

            window.quiz.startRandomQuiz();

        },

        onFavorites() {

            UI.showFavorites();

            UI.renderFavorites(
                Storage.getFavorites()
            );

        },

        onStatistics() {

            const stats = {

                bestPercent:
                    Storage.getBestPercent(),

                lastScore:
                    Storage.getLastScore(),

                lastTotal:
                    Storage.getLastTotal(),

                attempts:
                    Storage.getAttempts(),

                correct:
                    Storage.getTotalCorrect(),

                wrong:
                    Storage.getTotalWrong(),

                accuracy:
                    Storage.getAccuracy()

            };

            UI.updateStatistics(stats);

            UI.showStatistics();

        },

        onSettings() {

            UI.showSettings();

        },

        onDashboard() {

            UI.showDashboard();

        }

    });

    // ==========================================
    // Αγαπημένες ερωτήσεις
    // ==========================================

    UI.startFavoritesButton?.addEventListener(
        "click",
        () => {

            window.quiz.startFavoritesQuiz();

        }
    );

	UI.clearFavoritesButton?.addEventListener(
		"click",
		async () => {

			const ok = await UI.showConfirm(
				"Θέλεις να διαγράψεις όλες τις αγαπημένες ερωτήσεις;",
				{ title: "Διαγραφή αγαπημένων" }
			);

			if (!ok) return;

			Storage.clearFavorites();

			UI.renderFavorites([]);

			await UI.success(
				"Οι αγαπημένες ερωτήσεις διαγράφηκαν."
			);

		}
	);

    document.addEventListener(
        "click",
        (event) => {

            const button =
                event.target.closest(".remove-favorite");

            if (!button) return;

            const id =
                Number(button.dataset.id);

            Storage.removeFavorite(id);

            UI.renderFavorites(
                Storage.getFavorites()
            );

            window.quiz.updateFavoriteButton();

        }
    );

    // ==========================================
    // Toolbar shortcuts
    // ==========================================

    document.getElementById("topStudy")
        ?.addEventListener(
            "click",
            () => document.getElementById("btnStudy")?.click()
        );

    document.getElementById("topExam")
        ?.addEventListener(
            "click",
            () => document.getElementById("btnExam")?.click()
        );

    document.getElementById("topRandom")
        ?.addEventListener(
            "click",
            () => document.getElementById("btnRandom")?.click()
        );

    document.getElementById("topFavorites")
        ?.addEventListener(
            "click",
            () => document.getElementById("btnFavorites")?.click()
        );

    document.getElementById("topStatistics")
        ?.addEventListener(
            "click",
            () => document.getElementById("btnStatistics")?.click()
        );

    document.getElementById("topSettings")
        ?.addEventListener(
            "click",
            () => document.getElementById("btnSettings")?.click()
        );

}); // Τέλος DOMContentLoaded

/* =====================================================
   Dashboard
===================================================== */

function updateDashboard() {

    if (!window.Storage || !window.quiz) return;

    const bestPercent =
        Storage.getBestPercent();

    const lastScore =
        Storage.getLastScore();

    const lastTotal =
        Storage.getLastTotal();

    const attempts =
        Storage.getAttempts();

    const correct =
        Storage.getTotalCorrect();

    const wrong =
        Storage.getTotalWrong();

    const accuracy =
        Storage.getAccuracy();

    UI.updateDashboard({

        bestPercent,

        lastScore,

        lastTotal,

        attempts,

        correct,

        wrong,

        accuracy

    });

    UI.updateProgressRing(
        bestPercent
    );

}

/* =====================================================
   Κυκλική Πρόοδος
===================================================== */

function updateDashboardProgress(percent) {

    const circle =
        document.getElementById("progressCircle");

    const label =
        document.getElementById("progressPercent");

    if (!circle || !label) return;

    const radius = 60;

    const circumference =
        2 * Math.PI * radius;

    circle.style.strokeDasharray =
        circumference;

    const offset =
        circumference -
        (percent / 100) * circumference;

    circle.style.strokeDashoffset =
        offset;

    label.textContent =
        percent + "%";

}

function validateQuestions(questions) {

    if (!Array.isArray(questions) || !questions.length) {
        throw new Error(
            "Μη έγκυρη ή κενή τράπεζα ερωτήσεων."
        );
    }

    questions.forEach((q, i) => {

        if (
            !q ||
            typeof q.question !== "string" ||
            !q.question.trim() ||
            !Array.isArray(q.answers) ||
            q.answers.length < 2 ||
            !q.answers.every(a =>
                typeof a === "string" && a.trim()
            )
        ) {
            throw new Error(
                `Ερώτηση ${i + 1}: Μη έγκυρη εκφώνηση ή επιλογές.`
            );
        }

        if (
            !Number.isInteger(q.correct) ||
            q.correct < 0 ||
            q.correct >= q.answers.length
        ) {
            throw new Error(
                `Ερώτηση ${i + 1}: Μη έγκυρη σωστή απάντηση (correct).`
            );
        }

    });

    return questions;
}

function importedFavoritesId(questions) {

    const text = JSON.stringify(
        questions.map(q => [
            q.id,
            q.question,
            q.answers,
            q.correct
        ])
    );

    return "import:" + text;

}


// Επιβεβαίωση ενεργοποίησης μετά την επιτυχή αποθήκευση.
function confirmBankActivation(bank) {
    return UI.showConfirm(
        `Θέλεις να ορίσεις την τράπεζα «${bank.name}» ως ενεργή;\n\n` +
        `Ερωτήσεις: ${bank.questions.length}`,
        { title: "Ενεργοποίηση τράπεζας", okText: "Εντάξει" }
    );
}

function activateSavedBank(bank) {
    window.QUESTIONS = [...bank.questions];
    window.quiz.originalQuestions = [...bank.questions];
    window.quiz.questions = [...bank.questions];
    localStorage.setItem("quizlearn_active_bank", bank.id);
    Storage.setFavoritesBank(bank.id);
    const label = document.getElementById("activeQuestionsFile");
    if (label) {
        label.textContent = bank.name;
        label.title = bank.name;
    }
}

/* Επιλογή τράπεζας κατά την εκκίνηση */
function chooseStartupBank() {
    const dialog = document.getElementById("startupBankDialog");
    const defaultBtn = document.getElementById("startupDefaultBank");
    const importBtn = document.getElementById("startupImportBank");
    const savedBtn = document.getElementById("startupSavedBanks");
    const input = document.getElementById("startupBankFile");
    const list = document.getElementById("startupSavedBankList");
    const status = document.getElementById("startupBankStatus");
    const validate = validateQuestions;
	
    return new Promise(resolve => {
        let busy = false;
        const buttons = [defaultBtn, importBtn, savedBtn];
        
		function finish(questions, name, id = null, favoritesId = null) {

			validate(questions);

			dialog.close();

			resolve({
				questions,
				name,
				id,
				favoritesId:
					favoritesId ??
					id ??
					importedFavoritesId(questions)
			});

		}
        async function run(action) {
            if (busy) return;
            busy = true;
            buttons.forEach(b => b.disabled = true);
            status.textContent = "";
            try { await action(); }
            catch (error) {

				console.error(error);

				await UI.error(error.message, {
					title: "Σφάλμα επιλογής τράπεζας"
				});

				status.textContent = error.message;

			}
            finally { busy = false; buttons.forEach(b => b.disabled = false); }
        }
        dialog.addEventListener("cancel", e => e.preventDefault());
        defaultBtn.addEventListener("click", () => run(async () => {
            let questions;
            if (location.protocol === "file:") {
                questions = JSON.parse(document.getElementById("defaultQuestionsBank").textContent);
            } else {
                const response = await fetch("./data/QuizLearn_Bank.json");
                if (!response.ok) throw new Error("Σφάλμα HTTP: " + response.status);
                questions = await response.json();
            }
            finish(questions, "Τράπεζα QuizLearn", null, "default");
        }));
        importBtn.addEventListener("click", () => { input.value = ""; input.click(); });
        input.addEventListener("change", () => run(async () => {
            const file = input.files[0];
            if (!file) return;
            if (!/\.(json|xml)$/i.test(file.name)) throw new Error("Επιλέξτε JSON ή XML.");
            const text = await file.text();
            let questions;
            if (/\.xml$/i.test(file.name)) {
                const result = QuizQTI.parse(text);
                questions = result.questions;
                validate(questions);
                if (!(await UI.showConfirm(
					`Συμβατές ερωτήσεις: ${questions.length}/${result.total}\n` +
					`Η δυσκολία ορίζεται ως μέτρια.\n` +
					`${result.warnings.join("\n")}\n\nΣυνέχεια;`,
					{ title: "Αναφορά συμβατότητας XML" }
				))) 
				return;
            } else questions = JSON.parse(text);
            validate(questions);
            const name = file.name.replace(/\.(json|xml)$/i, "");
            let id = null;
            if (await UI.showConfirm(
				`Να αποθηκευτεί η τράπεζα «${name}» στις Τράπεζές μου;`,
				{ title: "Αποθήκευση τράπεζας" }
			)) {

				const banks = await QuizBanks.getAll();

				if (!banks.some(b =>
					b.name.toLowerCase() === name.toLowerCase()
				) || (await UI.showConfirm(
					"Υπάρχει ήδη τράπεζα με αυτό το όνομα. Να δημιουργηθεί αντίγραφο;",
					{ title: "Διπλότυπη τράπεζα" }
				))) {

					id = (await QuizBanks.save(name, questions)).id;

					await UI.success(
						`Η τράπεζα «${name}» αποθηκεύτηκε επιτυχώς.\n\n` +
						`Ερωτήσεις: ${questions.length}`
					);

                    if (!(await confirmBankActivation({name, questions}))) {
                        input.value = "";
                        return;
                    }
				}

			}
            finish(questions, name, id);
        }));
        savedBtn.addEventListener("click", () => run(async () => {
            list.hidden = false;
            list.replaceChildren();
            const banks = await QuizBanks.getAll();
            if (!banks.length) {

				list.textContent =
					"Δεν υπάρχουν αποθηκευμένες τράπεζες.";

				await UI.info(
					"Δεν υπάρχουν αποθηκευμένες τράπεζες.",
					{ title: "Οι τράπεζές μου" }
				);

				return;

			}
            for (const bank of banks) {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "startup-bank-item";
                const icon = document.createElement("span");
                icon.className = "startup-bank-icon";
                icon.setAttribute("aria-hidden", "true");
                const details = document.createElement("span");
                details.className = "startup-bank-details";
                const name = document.createElement("strong");
                name.textContent = bank.name;
                const count = document.createElement("small");
                count.textContent = `${bank.questions.length} ${bank.questions.length === 1 ? "ερώτηση" : "ερωτήσεις"}`;
                details.append(name, count);
                const arrow = document.createElement("span");
                arrow.className = "startup-bank-arrow";
                arrow.setAttribute("aria-hidden", "true");
                arrow.textContent = "›";
                button.append(icon, details, arrow);
                button.addEventListener("click", () => run(() => finish(bank.questions, bank.name, bank.id)));
                list.appendChild(button);
            }
        }));
        dialog.showModal();
    });
}
