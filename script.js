
document.addEventListener('DOMContentLoaded', function() {
  const sections = document.querySelectorAll('section');
  if (sections.length >= 4) {
    sections[0].id = 'home'; 
    sections[1].id = 'features'; 
    sections[2].id = 'pricing'; 
    sections[3].id = 'contact'; 
  }

  const header = document.querySelector('header');
  const nav = document.querySelector('nav.hidden.md\\:flex');
  if (header && nav) {
    const hamburger = document.createElement('button');
    hamburger.innerHTML = '<i class="fas fa-bars text-2xl"></i>';
    hamburger.className = 'md:hidden text-gray-600 dark:text-gray-300 ml-4';
    hamburger.setAttribute('aria-label', 'Toggle menu');
    header.appendChild(hamburger);

    hamburger.addEventListener('click', function() {
      nav.classList.toggle('hidden');
    });
  }

  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        const targetId = href.substring(1);
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  const toggleContainer = document.querySelector('.inline-flex.mb-12');
  if (toggleContainer) {
    const monthlyBtn = toggleContainer.querySelector('button:first-child');
    const yearlyBtn = toggleContainer.querySelector('button:last-child');
    const priceElements = document.querySelectorAll('.text-blue-600.text-3xl.font-bold');

    function setMonthly() {
      priceElements[0].innerHTML = '$0.00<span class="text-base font-normal text-gray-500 dark:text-gray-400">/Month</span>';
      priceElements[1].innerHTML = '$29.00<span class="text-base font-normal text-gray-500 dark:text-gray-400">/Month</span>';
      priceElements[2].innerHTML = '$49.00<span class="text-base font-normal text-gray-500 dark:text-gray-400">/Month</span>';
      monthlyBtn.classList.add('bg-blue-600', 'text-white');
      monthlyBtn.classList.remove('text-gray-700', 'dark:text-gray-300');
      yearlyBtn.classList.remove('bg-blue-600', 'text-white');
      yearlyBtn.classList.add('text-gray-700', 'dark:text-gray-300');
    }

    function setYearly() {
      priceElements[0].innerHTML = '$0.00<span class="text-base font-normal text-gray-500 dark:text-gray-400">/Year</span>';
      priceElements[1].innerHTML = '$318.00<span class="text-base font-normal text-gray-500 dark:text-gray-400">/Year</span>';
      priceElements[2].innerHTML = '$539.00<span class="text-base font-normal text-gray-500 dark:text-gray-400">/Year</span>';
      yearlyBtn.classList.add('bg-blue-600', 'text-white');
      yearlyBtn.classList.remove('text-gray-700', 'dark:text-gray-300');
      monthlyBtn.classList.remove('bg-blue-600', 'text-white');
      monthlyBtn.classList.add('text-gray-700', 'dark:text-gray-300');
    }

    monthlyBtn.addEventListener('click', setMonthly);
    yearlyBtn.addEventListener('click', setYearly);
  }

  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const requiredInputs = form.querySelectorAll('input[required], textarea');
      let isValid = true;

      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.classList.add('border-red-500');
          input.classList.remove('border-gray-300', 'dark:border-gray-700');
        } else {
          input.classList.remove('border-red-500');
          input.classList.add('border-gray-300', 'dark:border-gray-700');
        }
      });

      if (isValid) {
        alert('Thank you! Your message has been sent successfully.');
        form.reset();
      } else {
        alert('Please fill in all required fields.');
      }
    });
  }

  const backToTopBtn = document.createElement('button');
  backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  backToTopBtn.className = 'fixed bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 opacity-0 pointer-events-none z-50';
  backToTopBtn.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(backToTopBtn);

  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
      backToTopBtn.classList.add('opacity-100', 'pointer-events-auto');
    } else {
      backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
      backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto');
    }
  });

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });

  const activeNavLinks = document.querySelectorAll('nav a[href^="#"]');
  const sectionIds = ['home', 'features', 'pricing', 'contact'];

  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 100; 

    sectionIds.forEach(id => {
      const section = document.getElementById(id);
      if (section) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionBottom = sectionTop + sectionHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          activeNavLinks.forEach(link => {
            link.classList.remove('text-blue-600', 'border-b-2', 'border-blue-600', 'pb-1', 'dark:text-blue-400', 'dark:border-blue-400');
            link.classList.add('text-gray-600', 'dark:text-gray-300');
          });
          const activeLink = document.querySelector(`nav a[href="#${id}"]`);
          if (activeLink) {
            activeLink.classList.remove('text-gray-600', 'dark:text-gray-300');
            activeLink.classList.add('text-blue-600', 'border-b-2', 'border-blue-600', 'pb-1', 'dark:text-blue-400', 'dark:border-blue-400');
          }
        }
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink);
  updateActiveNavLink();

  window.openPaymentModal = function(planName, planPrice) {
    event.stopPropagation();
    
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'fixed inset-0 flex items-center justify-center z-50 transition-opacity duration-300 backdrop-blur-sm';
    modalOverlay.id = 'custom-payment-modal';
    modalOverlay.style.zIndex = '9999';

    const modalContent = document.createElement('div');
    modalContent.className = 'bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto transform transition-all duration-300 scale-95 opacity-0';
    modalContent.id = 'custom-payment-content';

    modalContent.innerHTML = `
        <div class="p-6">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-2xl font-bold text-gray-800 dark:text-white">Payment for ${planName}</h2>
                <button onclick="window.closeCustomPaymentModal(true)" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-2xl">&times;</button>
            </div>
            
            <div class="mb-4">
                <p class="text-lg font-semibold text-blue-600">${planPrice}/Month</p>
                <p class="text-gray-600 dark:text-gray-300 mt-2">Please fill in your payment details:</p>
            </div>
            
            <form id="custom-payment-form" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Card Number</label>
                    <input type="text" placeholder="1234 5678 9012 3456" class="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" required>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Expiry Date</label>
                        <input type="text" placeholder="MM/YY" class="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">CVV</label>
                        <input type="text" placeholder="123" class="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" required>
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cardholder Name</label>
                    <input type="text" placeholder="John Doe" class="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" required>
                </div>
                
                <button type="button" onclick="window.processCustomPayment(this)" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-300">
                    Complete Payment
                </button>
            </form>
        </div>
    `;

    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);

    setTimeout(() => {
        modalContent.classList.remove('scale-95', 'opacity-0');
        modalContent.classList.add('scale-100', 'opacity-100');
    }, 10);
  };

  window.closeCustomPaymentModal = function(showNotification = false) {
    const modal = document.getElementById('custom-payment-modal');
    if (modal) {
      modal.remove();
      
      if (showNotification) {
        showTopRightNotification('plan closed', '#ff0910', 3000);
      }
    }
  };

  window.processCustomPayment = function(button) {
    button.disabled = true;
    
    showTopRightNotification('Processing payment...', '#f59e0b', 2000);
    
    setTimeout(() => {
      showTopRightNotification('Payment completed successfully!', '#10b981', 3000);
      
      setTimeout(() => {
        window.closeCustomPaymentModal(false);
        button.disabled = false;
      }, 3000);
    }, 2000);
  };
  function showTopRightNotification(message, color, duration = 3000) {
    const oldNotifications = document.querySelectorAll('.custom-notification');
    oldNotifications.forEach(notification => {
      notification.remove();
    });
    
    const notification = document.createElement('div');
    notification.className = 'custom-notification fixed top-4 right-4 text-white px-6 py-3 rounded-md shadow-lg z-[10000] transition-all duration-300 transform translate-x-full';
    notification.style.backgroundColor = color;
    notification.style.backdropFilter = 'blur(10px)';
    notification.style.boxShadow = '0 10px 25px rgba(0,0,0,0.3)';
    notification.style.border = '1px solid rgba(255,255,255,0.1)';
    notification.style.fontWeight = '600';
    notification.style.fontSize = '14px';
    notification.style.minWidth = '250px';
    notification.style.textAlign = 'center';
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.remove('translate-x-full');
      notification.classList.add('translate-x-0');
    }, 10);

    setTimeout(() => {
      notification.classList.remove('translate-x-0');
      notification.classList.add('translate-x-full');
      
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }, duration);
  }


  const pricingButtons = document.querySelectorAll('.grid.grid-cols-1.md\\:grid-cols-3 button');
  pricingButtons.forEach(button => {
    const newButton = button.cloneNode(true);
    button.parentNode.replaceChild(newButton, button);
  });

  const authLinks = document.querySelectorAll('.flex.items-center.gap-4 a');
  const loginLink = authLinks[0]; 
  const signUpLink = authLinks[1]; 
  loginLink.addEventListener('click', function(e) {
    e.preventDefault();
    showAuthModal('login');
  });

  signUpLink.addEventListener('click', function(e) {
    e.preventDefault();
    showAuthModal('signup');
  });

  function showAuthModal(type) {    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'fixed inset-0 flex items-center justify-center z-50 transition-opacity duration-300 backdrop-blur-md';
    modalOverlay.id = 'auth-modal-overlay';
    modalOverlay.style.backgroundImage = 'url("images/hero-2-bg.4f136e2cb3334913d0ce.png")';
    modalOverlay.style.backgroundSize = 'cover';
    modalOverlay.style.backgroundPosition = 'center';
    modalOverlay.style.backgroundRepeat = 'no-repeat';

    const modalContent = document.createElement('div');
    modalContent.className = 'bg-white/80 dark:bg-gray-800/80 rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto transform transition-all duration-300 scale-95 opacity-0';
    modalContent.id = 'auth-modal-content';

    const title = type === 'login' ? 'Login' : 'Sign Up';
    const fields = type === 'login' ?
      `<div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
        <input type="email" id="auth-email" class="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" required>
      </div>
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
        <input type="password" id="auth-password" class="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" required>
      </div>` :
      `<div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
        <input type="text" id="auth-name" class="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" required>
      </div>
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
        <input type="email" id="auth-email" class="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" required>
      </div>
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
        <input type="password" id="auth-password" class="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" required>
      </div>`;

    modalContent.innerHTML = `
      <div class="p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-2xl font-bold text-gray-800 dark:text-white">${title}</h2>
          <button id="close-auth-modal" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-2xl">&times;</button>
        </div>
        <form id="auth-form" class="space-y-4">
          ${fields}
          <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-300">${title}</button>
        </form>
      </div>
    `;

    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);

    setTimeout(() => {
      modalContent.classList.remove('scale-95', 'opacity-0');
      modalContent.classList.add('scale-100', 'opacity-100');
    }, 10);

    const closeModal = () => {
      modalContent.classList.remove('scale-100', 'opacity-100');
      modalContent.classList.add('scale-95', 'opacity-0');
      modalOverlay.classList.add('opacity-0');

      setTimeout(() => {
        document.body.removeChild(modalOverlay);
      }, 300);
    };

    modalContent.querySelector('#close-auth-modal').addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });

    modalContent.querySelector('#auth-form').addEventListener('submit', function(e) {
      e.preventDefault();

      const requiredInputs = modalContent.querySelectorAll('input[required]');

      let isValid = true;
      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.classList.add('border-red-500');
          input.classList.remove('border-gray-300', 'dark:border-gray-600');
        } else {
          input.classList.remove('border-red-500');
          input.classList.add('border-gray-300', 'dark:border-gray-600');
        }
      });

      if (!isValid) {
        alert('Please fill in all required fields.');
        return;
      }

      closeModal();
      const successMessage = type === 'login' ? 'Welcome sir' : 'Account created successfully';
      showAuthSuccessNotification(successMessage);
    });
  }

  function showAuthSuccessNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-md shadow-lg z-50 transition-all duration-300 flex items-center';
    notification.innerHTML = `<i class="fas fa-check mr-2"></i>${message}`;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.add('opacity-100');
    }, 10);

    setTimeout(() => {
      notification.classList.add('opacity-0');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-md shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 10);

    setTimeout(() => {
      notification.classList.add('translate-x-full');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  function showSuccessNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-md shadow-lg z-50 transition-all duration-300 flex flex-col items-center';
    notification.innerHTML = '<span class="text-2xl mb-1">✔</span><span>' + message + '</span>';

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.add('opacity-100');
    }, 10);

    setTimeout(() => {
      notification.classList.add('opacity-0');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  function showErrorNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-md shadow-lg z-50 transition-all duration-300';
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.add('opacity-100');
    }, 10);

    setTimeout(() => {
      notification.classList.add('opacity-0');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }
});