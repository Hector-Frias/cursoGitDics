// Tailwind Configuration
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "on-primary-fixed-variant": "#003ea6",
                "on-tertiary-container": "#70ceff",
                "tertiary-fixed": "#c3e8ff",
                "error-container": "#ffdad6",
                "inverse-on-surface": "#edf1f8",
                "surface-container-high": "#e4e8ef",
                "secondary-container": "#fc593a",
                "surface-dim": "#d6dae1",
                "surface-variant": "#dee3e9",
                "on-background": "#171c21",
                "primary": "#00328a",
                "background": "#f7f9ff",
                "on-primary-fixed": "#00174a",
                "on-secondary": "#ffffff",
                "surface-container-low": "#f0f4fb",
                "secondary": "#b5260b",
                "surface-container": "#eaeef5",
                "on-surface": "#171c21",
                "on-surface-variant": "#434653",
                "on-secondary-fixed-variant": "#8e1400",
                "on-error-container": "#93000a",
                "surface-tint": "#2156ca",
                "surface-container-lowest": "#ffffff",
                "tertiary-fixed-dim": "#7ad1ff",
                "tertiary-container": "#005776",
                "on-primary-container": "#afc1ff",
                "inverse-surface": "#2c3136",
                "on-tertiary-fixed": "#001e2c",
                "on-primary": "#ffffff",
                "on-tertiary": "#ffffff",
                "outline-variant": "#c3c6d6",
                "surface-container-highest": "#dee3e9",
                "secondary-fixed": "#ffdad3",
                "secondary-fixed-dim": "#ffb4a5",
                "on-error": "#ffffff",
                "primary-fixed": "#dbe1ff",
                "inverse-primary": "#b3c5ff",
                "primary-container": "#0047bb",
                "outline": "#737685",
                "surface-bright": "#f7f9ff",
                "error": "#ba1a1a",
                "on-tertiary-fixed-variant": "#004c68",
                "primary-fixed-dim": "#b3c5ff",
                "on-secondary-fixed": "#3e0400",
                "surface": "#f7f9ff",
                "on-secondary-container": "#580900",
                "tertiary": "#003f56"
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "2xl": "1rem",
                "full": "9999px"
            },
            spacing: {
                "container-max-width": "440px",
                "xs": "4px",
                "lg": "24px",
                "md": "16px",
                "sm": "8px",
                "unit": "4px",
                "xl": "48px"
            },
            fontFamily: {
                "label-sm": ["Inter"],
                "body-lg": ["Inter"],
                "body-md": ["Inter"],
                "label-md": ["Inter"],
                "headline-lg": ["Inter"],
                "headline-md": ["Inter"]
            },
            fontSize: {
                "label-sm": ["12px", { "lineHeight": "1", "fontWeight": "600" }],
                "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
                "body-md": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
                "label-md": ["14px", { "lineHeight": "1.4", "letterSpacing": "0.01em", "fontWeight": "500" }],
                "headline-lg": ["32px", { "lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "headline-md": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }]
            }
        },
    },
};

// UI Logic
document.addEventListener('DOMContentLoaded', () => {
    // Page fade-in
    const body = document.getElementById('body-content');
    body.classList.remove('opacity-0');

    // Password Toggle Logic
    const togglePassword = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');
    const passwordIcon = document.getElementById('password-icon');

    if (togglePassword && passwordInput && passwordIcon) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            passwordIcon.textContent = type === 'password' ? 'visibility' : 'visibility_off';
            
            // Add a little scale effect to the icon
            passwordIcon.style.transform = 'scale(1.2)';
            setTimeout(() => {
                passwordIcon.style.transform = 'scale(1)';
            }, 150);
        });
    }

    // Form Submission Handling (Demo)
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            const originalContent = submitBtn.innerHTML;
            
            // Loading state demo
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Iniciando...</span>
            `;

            setTimeout(() => {
                alert('¡Login exitoso! (Demo)');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalContent;
            }, 1500);
        });
    }
});
