# Codebase Report

## Folder Structure
```
ErrorDebugger
├── ErrorDebugger.css
├── ErrorDebugger.html
└── ErrorDebugger.js
```

---

## Code Summary
Current work\ErrorDebugger\ErrorDebugger.css:
```css
html, body {
    width: 100%;
    min-height: 100%;
    margin: 0;
}
body {
    background-color: #f8f9fa;
}
.app-container {
    width: 100%;
    max-width: none;
    padding: 15px;
}
/* Workspace */
.workspace {
    display: grid;
    gap: 15px;
    width: 100%;
}
/* Side by Side */
.workspace.side-by-side {
    grid-template-columns: 1fr 1fr;
}
/* Stacked */
.workspace.stacked {
    grid-template-columns: 1fr;
}
/* Panels */
.workspace-panel {
    min-width: 0;
    padding: 15px;
    background: white;
    border: 1px solid #dee2e6;
    border-radius: 6px;
}
/* Input */
#errorInput {
    width: 100%;
    min-height: 650px;
    font-family: Consolas, monospace;
    font-size: 13px;
    resize: vertical;
}
/* Preview */
.preview-frame {
    width: 100%;
    height: 650px;
    border: 1px solid #dee2e6;
    border-radius: 5px;
    background: white;
}
/* Mobile */
@media (max-width: 767px) {
    .workspace.side-by-side {
        grid-template-columns: 1fr;
    }
    #errorInput {
        min-height: 250px;
    }
    .preview-frame {
        height: 400px;
    }
}
```

Current work\ErrorDebugger\ErrorDebugger.html:
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Error & Debugger Helper</title>
    <!-- Bootstrap -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- Bootstrap Icons -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
    <!-- Custom CSS -->
    <link href="./ErrorDebugger.css" rel="stylesheet">
</head>
<body>
    <div class="app-container">
        <h4 class="mb-3">Error & Debugger Helper</h4>
        <!-- Toggle Buttons -->
        <div class="d-flex gap-2 mb-3">
            <button class="btn btn-outline-primary active" type="button" data-bs-toggle="collapse"
                data-bs-target="#webPanel" aria-expanded="true">
                <i class="bi bi-globe"></i> Web
            </button>
        </div>
        <!-- Web Panel -->
        <div class="collapse show" id="webPanel">
            <!-- Toolbar -->
            <div class="d-flex justify-content-end align-items-center gap-2 mb-3">
                <span class="small text-muted">Layout:</span>
                <div class="btn-group" role="group">
                    <button type="button" class="btn btn-outline-secondary active" id="sideBySideBtn"
                        title="Side by Side">
                        <i class="bi bi-layout-split"></i>
                    </button>
                    <button type="button" class="btn btn-outline-secondary" id="stackedBtn" title="Stacked">
                        <i class="bi bi-layout-text-window"></i>
                    </button>
                </div>
            </div>
            <!-- Workspace -->
            <div class="workspace side-by-side" id="workspace">
                <!-- Input -->
                <div class="workspace-panel">
                    <h6>Paste Web Error here</h6>
                    <textarea id="errorInput" class="form-control"
                        placeholder="Paste your error.responseText here..."></textarea>
                </div>
                <!-- Preview -->
                <div class="workspace-panel">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <h6 class="mb-0">Preview</h6>
                        <span class="badge text-bg-secondary">
                            HTML Preview
                        </span>
                    </div>
                    <iframe id="errorPreview" class="preview-frame" sandbox="" title="Error response preview">
                    </iframe>
                </div>
            </div>
        </div>
    </div>
    <!-- Bootstrap JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <!-- Custom JS -->
    <script src="./ErrorDebugger.js"></script>
</body>
</html>
```

Current work\ErrorDebugger\ErrorDebugger.js:
```js
document.addEventListener("DOMContentLoaded", function () {
    const errorInput = document.getElementById("errorInput");
    const errorPreview = document.getElementById("errorPreview");
    const workspace = document.getElementById("workspace");
    const sideBySideBtn = document.getElementById("sideBySideBtn");
    const stackedBtn = document.getElementById("stackedBtn");
    // HTML Preview
    errorInput.addEventListener("input", function () {
        errorPreview.srcdoc = errorInput.value;
    });
    // Side by Side Layout
    sideBySideBtn.addEventListener("click", function () {
        workspace.classList.remove("stacked");
        workspace.classList.add("side-by-side");
        sideBySideBtn.classList.add("active");
        stackedBtn.classList.remove("active");
    });
    // Stacked Layout
    stackedBtn.addEventListener("click", function () {
        workspace.classList.remove("side-by-side");
        workspace.classList.add("stacked");
        stackedBtn.classList.add("active");
        sideBySideBtn.classList.remove("active");
    });
});
```



---

