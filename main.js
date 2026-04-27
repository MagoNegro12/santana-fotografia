(function() {
    'use strict';

    window.onload = function() {
        init();
    };

    function getPageName() {
        const path = window.location.pathname;
        if (path.includes('casamento')) return 'casamento';
        if (path.includes('batizado')) return 'batizado';
        if (path.includes('ensaio')) return 'ensaio';
        if (path.includes('aniversario')) return 'aniversario';
        if (path.includes('debutante')) return 'debutante';
        
        const title = document.title.toLowerCase();
        if (title.includes('casamento')) return 'casamento';
        if (title.includes('batizado')) return 'batizado';
        if (title.includes('ensaio')) return 'ensaio';
        if (title.includes('aniversário')) return 'aniversario';
        if (title.includes('debutante')) return 'debutante';
        return 'casamento';
    }

    function getImgFolder(page) {
        const folders = {
            'casamento': 'casamento',
            'batizado': 'batizado',
            'ensaio': 'ensaio',
            'aniversario': 'Aniversario',
            'debutante': 'Debutante'
        };
        return folders[page] || 'casamento';
    }

    function init() {
        headerScroll();
        mobileNavToggle();
        scrollIndicatorClick();
        loadPortfolioImages();
        loadCoverImage();
        setupBudgetButtons();
    }

    function loadCoverImage() {
        var page = getPageName();
        var imgFolder = getImgFolder(page);
        var heroImg = document.getElementById('heroImage');
        
        if (!heroImg) return;
        
        function tryLoadCover(num) {
            if (num > 200) return;
            
            var numStr = num.toString().padStart(2, '0');
            var numStrNoPad = num.toString();
            
            var img = new Image();
            img.src = 'capas/' + imgFolder + '/' + numStr + '.jpg';
            
            img.onload = function() {
                heroImg.src = img.src;
            };
            
            img.onerror = function() {
                var img2 = new Image();
                img2.src = 'capas/' + imgFolder + '/' + numStrNoPad + '.jpg';
                
                img2.onload = function() {
                    heroImg.src = img2.src;
                };
                
                img2.onerror = function() {
                    tryLoadCover(num + 1);
                };
            };
        }
        
        tryLoadCover(1);
    }

    function setupBudgetButtons() {
        const buttons = document.querySelectorAll('.package-cta');
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].onclick = function() {
                var card = this.parentElement;
                if (card) {
                    openBudgetModal(card);
                }
            };
        }
    }

    function loadPortfolioImages() {
        var page = getPageName();
        var imgFolder = getImgFolder(page);
        var portfolioGrid = document.getElementById('portfolioGrid');
        
        if (!portfolioGrid) return;
        
        var loadedCount = 0;
        
        function tryNextImage(num) {
            if (num > 200) return;
            
            var numStr = num.toString().padStart(2, '0');
            var numStrNoPad = num.toString();
            var numStr3 = num.toString().padStart(3, '0');
            
            var paths = [
                'img/' + imgFolder + '/' + numStr + '.jpg',
                'img/' + imgFolder + '/' + numStrNoPad + '.jpg',
                'img/' + imgFolder + '/' + numStr3 + '.jpg',
                'img/' + imgFolder + '/IMG_' + numStr + '.jpg',
                'img/' + imgFolder + '/MG_' + numStr + '.jpg',
                'img/' + imgFolder + '/0' + numStr + '_MG_.jpg'
            ];
            
            tryPath(paths, 0, num);
        }
        
        function tryPath(paths, index, num) {
            if (index >= paths.length) {
                tryNextImage(num + 1);
                return;
            }
            
            var img = new Image();
            img.src = paths[index];
            
            img.onload = function() {
                addPortfolioItem(paths[index], num + 1);
            };
            
            img.onerror = function() {
                tryPath(paths, index + 1, num);
            };
        }
        
        function addPortfolioItem(src, nextNum) {
            var item = document.createElement('div');
            item.className = 'portfolio-item';
            item.setAttribute('data-category', page);
            item.setAttribute('data-index', loadedCount);
            
            item.innerHTML = '<img src="' + src + '" alt="' + page.charAt(0).toUpperCase() + page.slice(1) + '" loading="lazy"><div class="portfolio-overlay"><span class="portfolio-category">' + page.charAt(0).toUpperCase() + page.slice(1) + '</span></div>';
            
            item.onclick = function() {
                var index = parseInt(this.getAttribute('data-index'));
                openPortfolioLightbox(index);
            };
            
            portfolioGrid.appendChild(item);
            loadedCount++;
            tryNextImage(nextNum);
        }
        
        tryNextImage(1);
    }

    window.openPortfolioLightbox = function(index) {
        var items = document.querySelectorAll('.portfolio-item');
        if (!items.length) return;
        
        var lightbox = document.getElementById('lightbox');
        var lightboxImg = document.querySelector('.lightbox-image');
        if (!lightbox || !lightboxImg) return;
        
        var currentIndex = index;
        var totalSpan = lightbox.querySelector('.total');
        var currentSpan = lightbox.querySelector('.current');
        
        function updateImage() {
            var img = items[currentIndex].querySelector('img');
            if (img) {
                lightboxImg.src = img.src;
                if (currentSpan) currentSpan.textContent = currentIndex + 1;
                if (totalSpan) totalSpan.textContent = items.length;
            }
        }
        
        updateImage();
        lightbox.style.display = 'flex';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        var closeBtn = lightbox.querySelector('.lightbox-close');
        if (closeBtn) {
            closeBtn.onclick = function() {
                lightbox.classList.remove('active');
                lightbox.style.display = '';
                document.body.style.overflow = '';
            };
        }
        
        var nextBtn = lightbox.querySelector('.lightbox-next');
        if (nextBtn) {
            nextBtn.onclick = function(e) {
                e.stopPropagation();
                currentIndex = (currentIndex + 1) % items.length;
                updateImage();
            };
        }
        
        var prevBtn = lightbox.querySelector('.lightbox-prev');
        if (prevBtn) {
            prevBtn.onclick = function(e) {
                e.stopPropagation();
                currentIndex = (currentIndex - 1 + items.length) % items.length;
                updateImage();
            };
        }
    };

    function headerScroll() {
        var header = document.getElementById('header');
        if (!header) return;
        
        window.onscroll = function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        };
    }

    function mobileNavToggle() {
        var hamburger = document.getElementById('hamburger');
        var mobileNav = document.getElementById('mobileNav');
        if (!hamburger || !mobileNav) return;
        
        hamburger.onclick = function() {
            mobileNav.classList.toggle('active');
            hamburger.classList.toggle('active');
        };
    }

    function scrollIndicatorClick() {
        var indicator = document.getElementById('scrollIndicator');
        if (!indicator) return;
        
        indicator.onclick = function() {
            var target = document.getElementById('pacotes');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        };
    }

    window.openBudgetModal = function(card) {
        var modal = document.getElementById('budgetModal');
        if (!modal) return;
        
        var nameEl = card.querySelector('.package-name');
        var name = nameEl ? nameEl.textContent.trim() : 'Pacote';
        name = name.replace(/R\$[\d.,]+/, '').replace('R$', '').trim();
        
        var priceEl = card.querySelector('.price-inline');
        var price = priceEl ? priceEl.textContent.replace('R$', '').trim() : '0';
        
        var features = [];
        var featureSpans = card.querySelectorAll('.feature span');
        for (var i = 0; i < featureSpans.length; i++) {
            features.push(featureSpans[i].textContent.trim());
        }
        
        var header = modal.querySelector('.modal-header');
        if (header) {
            var h3 = header.querySelector('h3');
            if (h3) h3.textContent = name + ' - R$ ' + price;
        }
        
        var detailsContainer = modal.querySelector('.modal-package-details');
        if (detailsContainer) {
            var html = '<ul>';
            for (var j = 0; j < features.length; j++) {
                html += '<li>✓ ' + features[j] + '</li>';
            }
            html += '</ul>';
            detailsContainer.innerHTML = html;
        }
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        var form = modal.querySelector('#budgetForm');
        if (form) {
            form.onsubmit = function(e) {
                e.preventDefault();
                submitBudgetForm(modal, name, price, features);
            };
        }
        
        var submitBtn = modal.querySelector('.form-submit');
        if (submitBtn) {
            submitBtn.onclick = function(e) {
                e.preventDefault();
                submitBudgetForm(modal, name, price, features);
            };
        }
        
        var closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.onclick = function() {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            };
        }
        
        var overlay = modal.querySelector('.modal-overlay');
        if (overlay) {
            overlay.onclick = function() {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            };
        }
    };

    window.submitBudgetForm = function(modal, name, price, features) {
        var nome = modal.querySelector('#modalNome') ? modal.querySelector('#modalNome').value : '';
        var data = modal.querySelector('#modalData') ? modal.querySelector('#modalData').value : '';
        var local = modal.querySelector('#modalLocal') ? modal.querySelector('#modalLocal').value : '';
        var mensagem = modal.querySelector('#modalMensagem') ? modal.querySelector('#modalMensagem').value : '';
        
        if (!nome) {
            alert('Por favor, preencha seu nome.');
            return;
        }
        
        var page = getPageName();
        var tipo = page.charAt(0).toUpperCase() + page.slice(1);
        
        var featuresText = '';
        for (var k = 0; k < features.length; k++) {
            featuresText += '\n✓ ' + features[k];
        }
        
        var mensagemWhats = '*Orçamento - ' + tipo + '*\n\n*Pacote:* ' + name + '\n*Valor:* R$ ' + price + featuresText + '\n\n---\n*Nome:* ' + nome + '\n*Data:* ' + (data || 'Não informada') + '\n*Local:* ' + (local || 'Não informado') + '\n*Mensagem:* ' + (mensagem || 'Nenhuma');
        
        var phone = '5577991697637';
        var url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(mensagemWhats);
        
        window.open(url, '_blank');
        
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };
})();