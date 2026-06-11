document.addEventListener('DOMContentLoaded', () => {
  // --- Header Scroll Effect ---
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Hamburger Menu ---
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = navMenu.querySelectorAll('a');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const isOpened = navMenu.classList.contains('active');
    
    // Toggle menu icon between bars (hamburger) and xmark (close)
    const icon = menuToggle.querySelector('i');
    if (isOpened) {
      icon.className = 'fa-solid fa-xmark';
    } else {
      icon.className = 'fa-solid fa-bars';
    }
  });

  // Auto-close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = menuToggle.querySelector('i');
      icon.className = 'fa-solid fa-bars';
    });
  });

  // --- Background Sparkle Spawner ---
  const sparkleContainer = document.getElementById('sparkle-container');
  const maxSparkles = 25;

  function spawnSparkle() {
    if (sparkleContainer.children.length >= maxSparkles) return;

    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');

    // Randomize characteristics
    const size = Math.random() * 12 + 8; // 8px to 20px
    const startX = Math.random() * 100;  // 0% to 100% viewport width
    const duration = Math.random() * 6 + 4; // 4s to 10s
    const delay = Math.random() * 5;     // 0s to 5s

    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.left = `${startX}vw`;
    sparkle.style.animationDuration = `${duration}s`;
    sparkle.style.animationDelay = `-${delay}s`; // start immediately at random point in animation

    // Set colors matching our gold and pink theme
    const colors = ['var(--accent-gold)', 'var(--accent-gold-light)', 'var(--primary-pink-light)', '#ffffff'];
    sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];

    sparkleContainer.appendChild(sparkle);

    // Remove element after animation completes to avoid memory leak
    setTimeout(() => {
      sparkle.remove();
    }, duration * 1000);
  }

  // Initial batch of sparkles
  for (let i = 0; i < maxSparkles; i++) {
    spawnSparkle();
  }

  // Keep spawning sparkles periodically
  setInterval(spawnSparkle, 1000);


  // --- Pouch Customizer Logic ---
  const pouchPreview = document.getElementById('pouch-preview');
  const pouchLetters = document.getElementById('pouch-letters');
  const pouchTextInput = document.getElementById('pouch-text');
  const colorOptions = document.querySelectorAll('.color-option');
  const iconPatchBtns = document.querySelectorAll('.icon-patch-btn');
  const whatsappBtn = document.getElementById('whatsapp-order-btn');

  // Customizer State
  let customizerState = {
    color: 'pink',
    colorName: 'Pink Sparkle',
    text: 'GLAM',
    activeIcons: []
  };

  // 1. Color Picker Handler
  colorOptions.forEach(option => {
    option.addEventListener('click', (e) => {
      // Update UI active class
      colorOptions.forEach(btn => btn.classList.remove('active'));
      option.classList.add('active');

      // Update State
      const color = option.getAttribute('data-color');
      customizerState.color = color;
      customizerState.colorName = option.getAttribute('title');

      // Update Preview Bag Class
      // Remove other pouch color classes
      pouchPreview.className = 'pouch-base';
      pouchPreview.classList.add(`pouch-color-${color}`);

      updateWhatsAppLink();
    });
  });

  // 2. Text Input Handler (Initials / Spelling)
  pouchTextInput.addEventListener('input', (e) => {
    // Force uppercase and clean characters (alphanumeric only)
    let text = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    
    // Limit to 6 characters
    if (text.length > 6) {
      text = text.substring(0, 6);
    }
    
    e.target.value = text;
    customizerState.text = text;
    renderPatches();
    updateWhatsAppLink();
  });

  // 3. Icon Patches Handler
  iconPatchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const icon = btn.getAttribute('data-icon');
      
      if (customizerState.activeIcons.includes(icon)) {
        // Remove icon
        customizerState.activeIcons = customizerState.activeIcons.filter(item => item !== icon);
        btn.classList.remove('active');
      } else {
        // Add icon (limit to max 3 additional icon patches to keep it fitting)
        if (customizerState.activeIcons.length >= 3) {
          alert('You can select a maximum of 3 icon patches!');
          return;
        }
        customizerState.activeIcons.push(icon);
        btn.classList.add('active');
      }

      renderPatches();
      updateWhatsAppLink();
    });
  });

  // 4. Render Patches on Mockup Pouch
  function renderPatches() {
    // Clear container
    pouchLetters.innerHTML = '';

    // Render Text Letters
    const letters = customizerState.text.split('');
    letters.forEach(letter => {
      const patch = document.createElement('span');
      patch.classList.add('chenille-patch');
      patch.textContent = letter;
      pouchLetters.appendChild(patch);
    });

    // Render Icon Patches
    customizerState.activeIcons.forEach(icon => {
      const patch = document.createElement('span');
      patch.classList.add('chenille-patch');
      patch.textContent = icon;
      pouchLetters.appendChild(patch);
    });

    // Handle empty state (if user cleared the input and no icons are active)
    if (letters.length === 0 && customizerState.activeIcons.length === 0) {
      const placeholder = document.createElement('span');
      placeholder.style.color = 'rgba(255, 255, 255, 0.4)';
      placeholder.style.fontStyle = 'italic';
      placeholder.style.fontSize = '1.1rem';
      placeholder.textContent = 'Spell your style...';
      pouchLetters.appendChild(placeholder);
    }
  }

  // 5. Update WhatsApp Link dynamically
  function updateWhatsAppLink() {
    const phoneNumber = '27723169685'; // South Africa country code 27 + number without leading zero (723169685)
    
    // Construct message
    let message = `Hi Glitter Pop by Z! ✨\n\n`;
    message += `I'd like to order a Custom Beauty Bag designed from your website customizer!\n\n`;
    message += `🌸 **Custom Design Details:**\n`;
    message += `- **Bag Color:** ${customizerState.colorName}\n`;
    message += `- **Custom Initials:** ${customizerState.text || 'None'}\n`;
    
    if (customizerState.activeIcons.length > 0) {
      message += `- **Decorative Patches:** ${customizerState.activeIcons.join(', ')}\n`;
    } else {
      message += `- **Decorative Patches:** None\n`;
    }
    
    message += `\nPlease let me know the details and steps to complete my order! 💖`;

    // URL encode the message
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Update button behavior
    whatsappBtn.onclick = () => {
      window.open(whatsappUrl, '_blank');
    };
  }

  // Run initial updates
  renderPatches();
  updateWhatsAppLink();
});
