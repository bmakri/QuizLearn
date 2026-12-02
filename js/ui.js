/* =====================================================
   QuizLearn
   UI Manager
===================================================== */

class UIManager {

    constructor() {

        /* ==========================================
           Screens
        ========================================== */

        this.dashboard =
            document.getElementById("dashboard");

        this.quizScreen =
            document.getElementById("quizScreen");

        this.resultModal =
            document.getElementById("resultModal");
			
		this.favoritesScreen =
			document.getElementById("favoritesScreen");
			
		this.settingsScreen =
			document.getElementById("settingsScreen");
			
		this.statisticsScreen =
			document.getElementById("statisticsScreen");

		this.favoritesList =
			document.getElementById("favoritesList");
			
		this.favoritesTitle =
			document.getElementById("favoritesTitle");

		this.startFavoritesButton =
			document.getElementById("startFavoritesBtn");

		this.clearFavoritesButton =
			document.getElementById("clearFavoritesBtn");

		this.homeLinks =
			document.querySelectorAll(".homeLink");
			
		


        /* ==========================================
           Dashboard Buttons
        ========================================== */

        this.studyButton =
            document.getElementById("btnStudy");

        this.examButton =
            document.getElementById("btnExam");

        this.randomButton =
            document.getElementById("btnRandom");

        this.favoriteButton =
            document.getElementById("btnFavorites");

        this.statisticsButton =
            document.getElementById("btnStatistics");

        this.settingsButton =
            document.getElementById("btnSettings");

        this.dashboardButton =
            document.getElementById("dashboardBtn");
		



        /* ==========================================
           Quiz Buttons
        ========================================== */

        this.nextButton =
            document.getElementById("nextBtn");

        this.prevButton =
            document.getElementById("prevBtn");

        this.restartButton =
            document.getElementById("restartBtn");
			
		this.reviewButton =
			document.getElementById("reviewBtn");

        this.favoriteQuestionButton =
            document.getElementById("favoriteBtn");

        this.hintButton =
            document.getElementById("hintBtn");


        /* ==========================================
           Quiz Elements
        ========================================== */

        this.questionCounter =
            document.getElementById("questionCounter");
		
		this.answeredCounter =
			document.getElementById("answeredCounter");

		this.skippedCounter =
			document.getElementById("skippedCounter");

        this.scoreLabel =
            document.getElementById("scoreLabel");

        this.questionText =
            document.getElementById("questionText");

        this.answers =
            document.getElementById("answers");

        this.hintBox =
            document.getElementById("hintBox");

        this.feedback =
            document.getElementById("feedback");

        this.timer =
            document.getElementById("timer");


        /* ==========================================
           Dashboard Elements
        ========================================== */

        this.bestScoreValue =
            document.getElementById("bestScoreValue");

        this.lastScoreValue =
            document.getElementById("lastScoreValue");

        this.attemptsValue =
            document.getElementById("attemptsValue");

        this.accuracyValue =
            document.getElementById("accuracyValue");

        this.correctValue =
            document.getElementById("correctValue");

        this.wrongValue =
            document.getElementById("wrongValue");

        this.progressCircle =
            document.getElementById("progressCircle");

        this.progressPercent =
            document.getElementById("progressPercent");

    }

    /* ==========================================
       Απόκρυψη όλων των οθονών
    ========================================== */

	   hideAllScreens() {
	this.dashboard?.classList.add("hidden");
	this.quizScreen?.classList.add("hidden");
	this.favoritesScreen?.classList.add("hidden");
	this.statisticsScreen?.classList.add("hidden");
	this.settingsScreen?.classList.add("hidden");

	document.getElementById("examDetailsScreen")
		?.classList.add("hidden");


		// Απόκρυψη της Δημιουργίας Quiz
		document.getElementById("generatorScreen")?.classList.add("hidden");

		this.resultModal?.classList.add("hidden");

	}

    /* ==========================================
       Dashboard
    ========================================== */

    showDashboard() {

		this.hideAllScreens();

		this.resetQuizUI();
		
		this.dashboard?.classList.remove("hidden");

	}
	
	showFavorites() {

		this.hideAllScreens();

		this.updateScreenTitle("favorites");

		this.favoritesScreen?.classList.remove("hidden");

	}

	hideFavorites() {

		this.favoritesScreen?.classList.add("hidden");

	}

	showStatistics() {

		this.hideAllScreens();

		this.statisticsScreen?.classList.remove("hidden");

	}
	
	showSettings() {

		this.hideAllScreens();

		this.settingsScreen?.classList.remove("hidden");

	}

	renderFavorites(favorites = []) {

		if (!this.favoritesList) return;
		
		if (this.startFavoritesButton) {

			this.startFavoritesButton.disabled =
				favorites.length === 0;

		}
		
		if (this.favoritesTitle) {

			this.favoritesTitle.textContent =
				`⭐ Αγαπημένες (${favorites.length})`;

		}

		if (favorites.length === 0) {

					this.favoritesList.innerHTML = `
			<div class="empty-message">

				<div style="font-size:48px;margin-bottom:12px;">
					⭐
				</div>

				<h3>Δεν υπάρχουν αγαπημένες ερωτήσεις</h3>

				<p>
					Ξεκίνα ένα Quiz και πάτησε το ⭐
					για να αποθηκεύσεις ερωτήσεις.
				</p>

			</div>
		`;

		return;
		
		

		}

		
		this.favoritesList.replaceChildren();

		favorites.forEach(id => {

			const question = window.quiz.originalQuestions.find(
				q => q.id === id
			);

			const text = question
				? question.question.substring(0, 80)
				: "Άγνωστη ερώτηση";

			const item = document.createElement("div");
			item.className = "favorite-item";

			const header = document.createElement("div");
			header.className = "favorite-header";

			const title = document.createElement("strong");
			title.textContent = `⭐ [${id}]`;

			const button = document.createElement("button");
			button.className = "remove-favorite";
			button.dataset.id = id;
			button.textContent = "🗑";

			const favoriteText = document.createElement("div");
			favoriteText.className = "favorite-text";
			favoriteText.textContent = `${text}...`;

			header.append(title, button);
			item.append(header, favoriteText);

			this.favoritesList.appendChild(item);

		});


		this.renderMath(this.favoritesList);
		
	}



    /* ==========================================
       Quiz
    ========================================== */

    showQuiz() {

		
		this.hideAllScreens();
		
		this.resetQuizUI();

		this.quizScreen?.classList.remove("hidden");
		
		if (window.quiz?.quizMode === "exam") {

			this.answeredCounter?.classList.remove("hidden");
			this.skippedCounter?.classList.remove("hidden");

		} else {

			this.answeredCounter?.classList.add("hidden");
			this.skippedCounter?.classList.add("hidden");

		}

	}


   /* ==========================================
	   Screen Title
	========================================== */

	
	updateScreenTitle(mode) {

		const isExam = mode === "exam";

		// Απόκρυψη βαθμολογίας στην εξέταση

		this.scoreLabel?.classList.toggle(
			"hidden",
			isExam
		);

		// Απόκρυψη κουμπιού υπόδειξης

		this.hintButton?.classList.toggle(
			"hidden",
			isExam
		);

		// Απόκρυψη εκπαιδευτικής ανατροφοδότησης

		if (isExam) {

			this.hideHint();

			this.hideFeedback();

			const answerStatus =
				document.getElementById("answerStatus");

			if (answerStatus) {
				answerStatus.textContent = "";
			}
		}

		let title = "📚 Μελέτη";


		switch (mode) {

			case "exam":
				title = "🎓 Εξέταση";
				break;

			case "random":
				title = "🎲 Τυχαίο Quiz";
				break;

			case "favorites":
				title = "⭐ Αγαπημένες";
				break;

			case "review":
				title = "📖 Επανάληψη Λαθών";
				break;

			case "statistics":
				title = "📊 Στατιστικά";
				break;

			case "settings":
				title = "⚙️ Ρυθμίσεις";
				break;

		}

		const activeTitle = document.querySelector(
			".screen:not(.hidden) .screenTitle"
		);

		if (activeTitle) {

			activeTitle.textContent = title;

		}

		
	}

    /* ==========================================
       Result
    ========================================== */

    showResult() {

        this.resultModal?.classList.remove("hidden");

    }

    hideResult() {

        this.resultModal?.classList.add("hidden");

    }
	
	/* ==========================================
	   Quiz Result
	========================================== */

	showQuizResult(score, total, percent, time, wrong, skipped) {

    if (!this.resultModal) return;

    this.quizScreen?.classList.add("hidden");

    const finalScore =
        document.getElementById("finalScore");

    const correctAnswers =
        document.getElementById("correctAnswers");

    const wrongAnswers =
        document.getElementById("wrongAnswers");
		
	const skippedAnswers =
		document.getElementById("skippedAnswers");
		
	const resultTime =
		document.getElementById("resultTime");
		
	const resultIcon =
		document.getElementById("resultIcon");

	const resultTitle =
		document.getElementById("resultTitle");
	
	const resultMessage =
		document.getElementById("resultMessage");

	if (resultTime) {

		resultTime.textContent = time;

	}

    if (finalScore) {

        finalScore.textContent =
            `${score} / ${total}`;

    }

    if (correctAnswers) {

        correctAnswers.textContent = score;

    }

    if (wrongAnswers) {

		wrongAnswers.textContent =
			wrong;

	}
	
	if (skippedAnswers) {

		skippedAnswers.textContent =
			skipped;

	}

   const stars = document.querySelector(".stars");

	if (stars) {

		let value = "⭐☆☆☆☆";

		if (percent === 100) {

			value = "⭐⭐⭐⭐⭐";

		} else if (percent >= 80) {

			value = "⭐⭐⭐⭐☆";

		} else if (percent >= 60) {

			value = "⭐⭐⭐☆☆";

		} else if (percent >= 40) {

			value = "⭐⭐☆☆☆";

		}

		stars.textContent = value;

	}


	if (resultIcon && resultTitle && resultMessage) {

		const mode = window.quiz?.quizMode ?? "study";

		// Ουδέτερο χρώμα για τις μαθησιακές λειτουργίες

		resultMessage.style.color = "#2563eb";

		switch (mode) {

			case "exam":

				if (percent >= 60) {

					resultIcon.textContent = "🏆";
					resultTitle.textContent =
						"Περάσατε την εξέταση";
					resultMessage.textContent =
						"✅ Συγχαρητήρια!";
					resultMessage.style.color = "#16a34a";

				} else {

					resultIcon.textContent = "📚";
					resultTitle.textContent =
						"Δεν περάσατε την εξέταση";
					resultMessage.textContent =
						"❌ Δοκιμάστε ξανά!";
					resultMessage.style.color = "#dc2626";

				}

				break;

			case "random":

				resultIcon.textContent = "🎯";
				resultTitle.textContent =
					"Ολοκλήρωση Quiz";
				resultMessage.textContent =
					"Δες την επίδοσή σου!";

				break;

			case "favorites":

				resultIcon.textContent = "⭐";
				resultTitle.textContent =
					"Ολοκλήρωση εξάσκησης";
				resultMessage.textContent =
					"Συνέχισε την εξάσκησή σου!";

				break;


			case "review":

				resultIcon.textContent = "🔄";
				resultTitle.textContent =
					"Ολοκλήρωση επανάληψης";
				resultMessage.textContent =
					"Αξιοποίησε όσα έμαθες!";

				break;

			case "study":
			default:

				resultIcon.textContent = "📚";
				resultTitle.textContent =
					"Ολοκλήρωση Μελέτης";
				resultMessage.textContent =
					"Συνέχισε τη μαθησιακή σου προσπάθεια!";

				break;
		}
	}


	const examDetailsButton =
		document.getElementById("examDetailsBtn");

	examDetailsButton?.classList.toggle(
		"hidden",
		window.quiz?.quizMode !== "exam" ||
		!window.quiz?.finished
	);
   
   this.showResult();

}

/* ==========================================
   Exam Details
========================================== */

showExamDetails(quiz) {

    if (
        !quiz ||
        quiz.quizMode !== "exam" ||
        !quiz.finished
    ) return;

    const screen =
        document.getElementById("examDetailsScreen");

    const summary =
        document.getElementById("examDetailsSummary");

    const list =
        document.getElementById("examDetailsList");

    const title =
        document.getElementById("examDetailsTitle");

    if (!screen || !summary || !list) return;

    const total = quiz.questions.length;

    const percent = total
        ? Math.round((quiz.score / total) * 100)
        : 0;

    /* Συγκεντρωτικά αποτελέσματα */

    summary.textContent =
        `Τελική βαθμολογία: ${quiz.score}/${total} (${percent}%)`;

    const counts = document.createElement("div");

    counts.textContent =
        `Σωστές: ${quiz.correctAnswers.length} · ` +
        `Λάθος: ${quiz.wrongAnswers.length} · ` +
        `Παραλείψεις: ${quiz.skippedQuestions.length}`;

    summary.appendChild(counts);

    /* Καθαρισμός προηγούμενης προβολής */

    list.replaceChildren();

    /* Βοηθητική μέθοδος δημιουργίας παραγράφων */

    const addLine = (parent, label, value) => {

        const p = document.createElement("p");

        const strong = document.createElement("strong");

        strong.textContent = label + " ";

        p.append(
            strong,
            document.createTextNode(String(value ?? ""))
        );

        parent.appendChild(p);

    };

    /* Αναλυτική παρουσίαση ερωτήσεων */

    quiz.questions.forEach((question, index) => {

        const selected = quiz.userAnswers[index];

        const skipped =
            selected === undefined || selected === null;

        const correct =
            !skipped && selected === question.correct;

        const item = document.createElement("article");

        item.className = "exam-detail-item " +
            (skipped
                ? "is-skipped"
                : correct
                    ? "is-correct"
                    : "is-wrong");

        /* Αριθμός ερώτησης */

        const heading = document.createElement("h3");

        heading.textContent = `Ερώτηση ${index + 1}`;

        item.appendChild(heading);

        /* Εκφώνηση */

        const questionText = document.createElement("p");

        questionText.textContent = question.question;

        item.appendChild(questionText);

        /* Κατάσταση απάντησης */

        const status = document.createElement("p");

        status.className = "exam-detail-status";

        status.textContent = skipped
            ? "⏭ Αναπάντητη ερώτηση"
            : correct
                ? "✓ Σωστή απάντηση"
                : "✗ Λανθασμένη απάντηση";

        item.appendChild(status);

        /* Απάντηση χρήστη */

        addLine(
            item,
            "Η απάντησή σας:",
            skipped
                ? "Δεν δόθηκε απάντηση."
                : question.answers[selected]
        );

        /* Σωστή απάντηση */

        addLine(
            item,
            "Σωστή απάντηση:",
            question.answers[question.correct]
        );

        /* Επεξήγηση */

        if (question.explanation) {

            const explanation =
                document.createElement("div");

            explanation.className =
                "exam-detail-explanation";

            addLine(
                explanation,
                "Επεξήγηση:",
                question.explanation
            );

            item.appendChild(explanation);

        }

        list.appendChild(item);

    });

    /* Εμφάνιση οθόνης */

    this.hideAllScreens();

    screen.classList.remove("hidden");

    this.renderMath(list);

    window.scrollTo(0, 0);

    title?.focus();

}


/* Επιστροφή στα αποτελέσματα */

showExamResultsAgain() {

    this.hideAllScreens();

    this.showResult();

    document.getElementById("examDetailsBtn")
        ?.focus();

}



	    /* ==========================================
       Toast
    ========================================== */

    toast(message, type = "info") {

        let toast = document.getElementById("toast");

        if (!toast) {

            toast = document.createElement("div");

            toast.id = "toast";

            document.body.appendChild(toast);

        }

        toast.className = `toast ${type}`;

        toast.textContent = message;

        toast.classList.add("show");

        setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);

    }


    /* ==========================================
       Alert
    ========================================== */

    alert(message) {

        window.alert(message);

    }


    /* ==========================================
       Confirm
    ========================================== */

    confirm(message) {

        return window.confirm(message);

    }


    /* ==========================================
       Loading
    ========================================== */

    showLoading() {

        let loader =
            document.getElementById("loading");

        if (!loader) {

            loader = document.createElement("div");

            loader.id = "loading";

            loader.className = "loading";

            loader.innerHTML = `
                <div class="spinner"></div>
                <p>Φόρτωση...</p>
            `;

            document.body.appendChild(loader);

        }

        loader.style.display = "flex";

    }


    hideLoading() {

        const loader =
            document.getElementById("loading");

        if (!loader) return;

        loader.style.display = "none";

    }
	
	    /* ==========================================
       Quiz Progress
    ========================================== */

    updateProgress(current, total) {

		if (!this.questionCounter) return;

		this.questionCounter.textContent =
			`📄 ${current} / ${total}`;
	}
	
	updateExamCounters(answered, skipped) {

		if (!this.answeredCounter || !this.skippedCounter) return;

		const requiredAnswers =
			window.quiz?.EXAM_REQUIRED_ANSWERS ?? 42;

		const maxSkips =
			window.quiz?.EXAM_MAX_SKIPS ?? 6;

		this.answeredCounter.textContent =
			`✅ ${answered} / ${requiredAnswers}`;

		this.skippedCounter.textContent =
			`⏭ ${skipped} / ${maxSkips}`;
	}
	
	updateExamButtons(answered, skipped) {

		if (!window.quiz) return;

	/*
	 * Το Skip παραμένει ενεργό.
	 *
	 * Ο πραγματικός έλεγχος του μέγιστου αριθμού
	 * παραλείψεων γίνεται στη skipQuestion().
	 *
	 * Αυτό είναι απαραίτητο ώστε, όταν ο χρήστης
	 * επιστρέψει με Previous σε ήδη παραλειφθείσα
	 * ερώτηση, να μπορεί να χρησιμοποιήσει ξανά
	 * το Skip χωρίς να δημιουργείται νέα παράλειψη.
	 */

		if (window.quiz.skipButton) {

			window.quiz.skipButton.disabled = false;

		}
	}
	
	updateNextButton(current, total) {

		if (!this.nextButton) return;

		if (
			window.quiz?.quizMode === "exam" &&
			current === total
		) {

			this.nextButton.textContent =
				"📤 Υποβολή Εξέτασης";

		} else {

			this.nextButton.textContent =
				"Επόμενη ▶";

		}

	}


    /* ==========================================
       Quiz Score
    ========================================== */

    updateScore(score, total) {

		if (!this.scoreLabel) return;

		this.scoreLabel.textContent =
			`🎯 ${score} / ${total}`;
	}


    /* ==========================================
       Dashboard Statistics
    ========================================== */

    updateDashboard(stats) {

        if (!stats) return;

        if (this.bestScoreValue)
			this.bestScoreValue.textContent =
				`${stats.bestPercent ?? 0}%`;

		if (this.lastScoreValue)
			this.lastScoreValue.textContent =
				`${stats.lastScore ?? 0} / ${stats.lastTotal ?? 0}`;

        if (this.attemptsValue)
            this.attemptsValue.textContent =
                stats.attempts ?? 0;

        if (this.correctValue)
            this.correctValue.textContent =
                stats.correct ?? 0;

        if (this.wrongValue)
            this.wrongValue.textContent =
                stats.wrong ?? 0;

        if (this.accuracyValue)
            this.accuracyValue.textContent =
                `${stats.accuracy ?? 0}%`;

    }

	/* ==========================================
	   Statistics Screen
	========================================== */

	updateStatistics(stats) {

		if (!stats) return;

		const best =
			document.getElementById("statisticsBest");

		const last =
			document.getElementById("statisticsLast");

		const attempts =
			document.getElementById("statisticsAttempts");

		const accuracy =
			document.getElementById("statisticsAccuracy");

		const correct =
			document.getElementById("statisticsCorrect");

		const wrong =
			document.getElementById("statisticsWrong");


		if (best)
			best.textContent =
				`${stats.bestPercent ?? 0}%`;

		if (last)
			last.textContent =
				`${stats.lastScore ?? 0} / ${stats.lastTotal ?? 0}`;

		if (attempts)
			attempts.textContent =
				stats.attempts ?? 0;

		if (accuracy)
			accuracy.textContent =
				`${stats.accuracy ?? 0}%`;

		if (correct)
			correct.textContent =
				stats.correct ?? 0;

		if (wrong)
			wrong.textContent =
				stats.wrong ?? 0;

	}


    /* ==========================================
       Progress Ring
    ========================================== */

    updateProgressRing(percent) {

        if (!this.progressCircle ||
            !this.progressPercent)
            return;

        const radius = 60;

        const circumference =
            2 * Math.PI * radius;

        this.progressCircle.style.strokeDasharray =
            circumference;

        const offset =
            circumference -
            (percent / 100) * circumference;

        this.progressCircle.style.strokeDashoffset =
            offset;

        this.progressPercent.textContent =
            `${percent}%`;

    }

	/* ==========================================
	   MathJax
	========================================== */

renderMath(element = null) {

    const targets = element ? [element] : undefined;

    // Φόρτωση βιβλιοθήκης από συγκεκριμένη διαδρομή
    const loadScript = (src) => new Promise((resolve, reject) => {

        const script = document.createElement("script");

        script.id = "MathJax-script";
        script.src = src;
        script.async = true;

        script.onload = async () => {
            try {
                await window.MathJax.startup.promise;
                resolve();
            } catch (error) {
                reject(error);
            }
        };

        script.onerror = () => {
            script.remove();
            const error = new Error("Αποτυχία φόρτωσης: " + src);
            error.scriptLoadFailed = true;
            reject(error);
        };

        document.head.appendChild(script);
    });

    // Μία κοινή διαδικασία φόρτωσης
    if (!window.mathJaxLoading) {

        window.mathJaxLoading = window.MathJax?.typesetPromise

            ? Promise.resolve()

            : loadScript("./libs/mathjax/startup.js")

                .catch(error => {
                    if (!error.scriptLoadFailed) throw error;

                    console.warn(
                        "MathJax: φόρτωση από CDN"
                    );

                    window.MathJax = window.createMathJaxConfig(
                        "https://cdn.jsdelivr.net/npm/@mathjax/mathjax-newcm-font@4.1.3"
                    );

					return loadScript(
						"https://cdn.jsdelivr.net/npm/mathjax@4.1.3/startup.js"
					);
                })

                .catch(error => {
                    window.mathJaxLoading = null;
                    throw error;
                });
    }

    window.mathJaxLoading
        .then(() => MathJax.typesetPromise(targets))
        .catch(error => {
            console.error("MathJax error:", error);
        });
}


    /* ==========================================
       Hint
    ========================================== */

    showHint(text = "") {

		if (!this.hintBox) return;

		this.hintBox.classList.remove("hidden");

		const p = document.createElement("p");
		p.textContent = text;
		this.hintBox.replaceChildren(p);

		this.renderMath(this.hintBox);
	}


    hideHint() {

        if (!this.hintBox) return;

        this.hintBox.classList.add("hidden");

        this.hintBox.innerHTML = "";

    }


    /* ==========================================
       Feedback
    ========================================== */

    showFeedback(text = "") {

		if (!this.feedback) return;

		this.feedback.classList.remove("hidden");

		const p = document.createElement("p");
		p.textContent = text;
		this.feedback.replaceChildren(p);

		this.renderMath(this.feedback);
	}


    hideFeedback() {

        if (!this.feedback) return;

        this.feedback.classList.add("hidden");

        this.feedback.innerHTML = "";

    }
	
	    /* ==========================================
       Event Binding
    ========================================== */

    bindEvents(callbacks = {}) {

        if (this.studyButton && callbacks.onStudy) {

            this.studyButton.addEventListener(
                "click",
                callbacks.onStudy
            );

        }

        if (this.examButton && callbacks.onExam) {

            this.examButton.addEventListener(
                "click",
                callbacks.onExam
            );

        }

        if (this.randomButton && callbacks.onRandom) {

            this.randomButton.addEventListener(
                "click",
                callbacks.onRandom
            );

        }
		
		
			if (this.favoriteButton && callbacks.onFavorites) {

    this.favoriteButton.addEventListener(
        "click",
        callbacks.onFavorites
    );

}

		if (this.statisticsButton && callbacks.onStatistics) {

			this.statisticsButton.addEventListener(
				"click",
				callbacks.onStatistics
			);

		}

		if (this.settingsButton && callbacks.onSettings) {

			this.settingsButton.addEventListener(
				"click",
				callbacks.onSettings
			);

		}

        if (this.dashboardButton && callbacks.onDashboard) {

            this.dashboardButton.addEventListener(
                "click",
                callbacks.onDashboard
            );

        }

    }

/* ==========================================
   Accessible Application Dialogs
========================================== */

showMessage(message, type = "info", options = {}) {

    const display = () => new Promise(resolve => {

        const dialog =
            document.getElementById("appDialog");

        const title =
            document.getElementById("appDialogTitle");

        const messageElement =
            document.getElementById("appDialogMessage");

        const icon =
            document.getElementById("appDialogIcon");

        const okButton =
            document.getElementById("appDialogOk");

        const cancelButton =
            document.getElementById("appDialogCancel");

        const inputGroup =
            document.getElementById("appDialogInputGroup");

        const input =
            document.getElementById("appDialogInput");

        const categories = {
            error: {
                title: "Σφάλμα",
                icon: "✖"
            },
            success: {
                title: "Επιτυχία",
                icon: "✓"
            },
            warning: {
                title: "Προειδοποίηση",
                icon: "⚠"
            },
            info: {
                title: "Ενημέρωση",
                icon: "ℹ"
            },
            confirm: {
                title: "Επιβεβαίωση",
                icon: "?"
            },
            prompt: {
                title: "Εισαγωγή κειμένου",
                icon: "✎"
            }
        };

        const category =
            categories[type] || categories.info;

        const isConfirm = type === "confirm";

        const isPrompt = type === "prompt";

        /* Στοιχείο επαναφοράς εστίασης */

        const previousFocus =
            options.returnFocus || document.activeElement;

        /* Περιεχόμενο διαλόγου */

        dialog.dataset.type = type;

        title.textContent =
            options.title || category.title;

        icon.textContent = category.icon;

        messageElement.textContent = message;

        /* Ρύθμιση πεδίου εισαγωγής */

        inputGroup.hidden = !isPrompt;

        input.disabled = !isPrompt;

        input.value = isPrompt
            ? (options.defaultValue ?? "")
            : "";

        /* Ρύθμιση κουμπιών */

        cancelButton.hidden = !(isConfirm || isPrompt);

        okButton.textContent = options.okText ||
            (isConfirm || isPrompt
                ? "Επιβεβαίωση"
                : "Εντάξει");

        dialog.returnValue = "cancel";

        /* Κλείσιμο με Escape */

        const handleCancel = event => {

            event.preventDefault();

            dialog.close("cancel");

        };

        dialog.addEventListener(
            "cancel",
            handleCancel
        );

        /* Επιβεβαίωση με Enter στο πεδίο */

        const handleInputKey = event => {

            if (event.key === "Enter" &&
                !event.isComposing) {

                event.preventDefault();

                dialog.close("ok");

            }

        };

        if (isPrompt) {

            input.addEventListener(
                "keydown",
                handleInputKey
            );

        }

        /* Κλείσιμο και επαναφορά εστίασης */

        dialog.addEventListener("close", () => {

            dialog.removeEventListener(
                "cancel",
                handleCancel
            );

            input.removeEventListener(
                "keydown",
                handleInputKey
            );

            const confirmed =
                dialog.returnValue === "ok";

            const result = isPrompt
                ? (confirmed ? input.value : null)
                : confirmed;

            /* Επαναφορά πεδίου εισαγωγής */

            input.value = "";

            input.disabled = true;

            inputGroup.hidden = true;

            /* Επαναφορά εστίασης */

            if (
                previousFocus instanceof HTMLElement &&
                previousFocus.isConnected &&
                previousFocus.getClientRects().length &&
                !previousFocus.disabled
            ) {
                previousFocus.focus();
            }

            resolve(result);

        }, { once: true });

        /* Άνοιγμα διαλόγου */

        dialog.showModal();

        /* Αυτόματη μεταφορά εστίασης */

        if (isPrompt) {

            input.focus();

            input.select();

        } else if (isConfirm) {

            cancelButton.focus();

        } else {

            okButton.focus();

        }

    });

    /* Διαδοχική εμφάνιση μηνυμάτων */

    const pending = (
        this.dialogQueue || Promise.resolve()
    ).then(display);

    this.dialogQueue = pending.catch(() => {});

    return pending;

}

/* ==========================================
   Message Categories
========================================== */

error(message, options = {}) {

    return this.showMessage(
        message, "error", options
    );

}

success(message, options = {}) {

    return this.showMessage(
        message, "success", options
    );

}

warning(message, options = {}) {

    return this.showMessage(
        message, "warning", options
    );

}

info(message, options = {}) {

    return this.showMessage(
        message, "info", options
    );

}

showConfirm(message, options = {}) {

    return this.showMessage(
        message, "confirm", options
    );

}

showPrompt(message, options = {}) {

    return this.showMessage(
        message, "prompt", options
    );

}

/* ==========================================
   Import Error - Compatibility
========================================== */

showImportError(message) {

    return this.error(message, {

        title: "Σφάλμα εισαγωγής",

        returnFocus: document.getElementById(
            "selectQuestionsFileBtn"
        )

    });

}


    /* ==========================================
       Reset UI
    ========================================== */

    resetQuizUI() {

        this.hideHint();

        this.hideFeedback();

        this.hideResult();

    }

}   // Τέλος UIManager


/* ==========================================
   Global Instance
========================================== */

window.UI = new UIManager();
