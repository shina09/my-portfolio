
const languageButton = document.getElementById("language-btn");

// Language Toggle
languageButton.addEventListener("click", function () {
    document.body.classList.toggle("english");

    const isEnglish = document.body.classList.contains("english");

    languageButton.textContent = isEnglish ? "KR" : "EN";
    document.documentElement.lang = isEnglish ? "en" : "ko";
});


// Hide all research screens
function hideResearchScreens() {
    document.getElementById("research-list").style.display = "none";

    document.querySelectorAll(
        ".research-area-detail, .paper-detail"
    ).forEach(element => {
        element.classList.remove("active");
    });
}


// Step 1 -> Step 2
function openArea(areaId) {
    hideResearchScreens();

    const target = document.getElementById("area-" + areaId);

    if (target) {
        target.classList.add("active");
        document.getElementById("research").scrollIntoView({
            behavior: "smooth"
        });
    }
}


// Step 2 -> Step 1
function closeArea() {
    hideResearchScreens();

    document.getElementById("research-list").style.display = "block";

    document.getElementById("research").scrollIntoView({
        behavior: "smooth"
    });
}


// Step 2 -> Step 3
function openPaper(paperId) {
    document.querySelectorAll(
        ".research-area-detail, .paper-detail"
    ).forEach(element => {
        element.classList.remove("active");
    });

    const target = document.getElementById("paper-" + paperId);

    if (target) {
        target.classList.add("active");

        document.getElementById("research").scrollIntoView({
            behavior: "smooth"
        });
    }
}


// 현재 논문이 속한 연구 분야 저장
let previousAreaId = null;

// Research 화면 숨기기
function hideResearchScreens() {
    document.getElementById("research-list").style.display = "none";

    document.querySelectorAll(
        ".research-area-detail, .paper-detail"
    ).forEach(element => {
        element.classList.remove("active");
    });
}

// 1단계 → 2단계: 연구 분야 열기
function openArea(areaId) {
    hideResearchScreens();

    document.getElementById("area-" + areaId).classList.add("active");

    document.getElementById("research").scrollIntoView({
        behavior: "smooth"
    });
}

// 2단계 → 1단계: 연구 분야 목록으로 돌아가기
function closeArea() {
    hideResearchScreens();

    previousAreaId = null;

    document.getElementById("research-list").style.display = "block";

    document.getElementById("research").scrollIntoView({
        behavior: "smooth"
    });
}

// 2단계 → 3단계: 개별 논문 열기
function openPaper(paperId) {

    // 현재 활성화된 연구 분야 기억
    const activeArea = document.querySelector(
        ".research-area-detail.active"
    );

    if (activeArea) {
        previousAreaId = activeArea.id;
    }

    // 연구 분야 화면 숨기기
    document.querySelectorAll(
        ".research-area-detail"
    ).forEach(element => {
        element.classList.remove("active");
    });

    // 선택한 논문만 표시
    document.getElementById(
        "paper-" + paperId
    ).classList.add("active");

    document.getElementById("research").scrollIntoView({
        behavior: "smooth"
    });
}

// 3단계 → 2단계: 직전에 보던 논문 목록으로 돌아가기
function closePaper() {

    // 모든 논문 상세 화면 숨기기
    document.querySelectorAll(
        ".paper-detail"
    ).forEach(element => {
        element.classList.remove("active");
    });

    // 이전 연구 분야 복원
    if (previousAreaId) {
        document.getElementById(
            previousAreaId
        ).classList.add("active");
    }

    document.getElementById("research").scrollIntoView({
        behavior: "smooth"
    });
}