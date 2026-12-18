document.addEventListener('DOMContentLoaded', function () {
            if (typeof feather !== 'undefined') feather.replace();

            const fnData = {};
            document.querySelectorAll('.footnotes-list li').forEach(li => {
                const num = li.id.replace('fn', '');
                fnData[num] = li.querySelector('.fn-text').innerHTML;
            });

            const tooltip = document.getElementById('fnTooltip');

            document.querySelectorAll('.fn').forEach(el => {
                el.addEventListener('mouseenter', function(e) {
                    const num = this.dataset.fn;
                    if (!fnData[num]) return;
                    tooltip.innerHTML = '<strong style="color:#c8102e;margin-right:4px;">' + num + '.</strong> ' + fnData[num];
                    tooltip.classList.add('visible');
                    positionTooltip(e);
                });
                el.addEventListener('mousemove', positionTooltip);
                el.addEventListener('mouseleave', function() {
                    tooltip.classList.remove('visible');
                });
                el.addEventListener('click', function(e) {
                    e.preventDefault();
                    const target = document.getElementById('fn' + this.dataset.fn);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        target.classList.add('fn-target');
                        setTimeout(() => target.classList.remove('fn-target'), 2500);
                    }
                    tooltip.classList.remove('visible');
                });
            });

            function positionTooltip(e) {
                const pad = 16;
                const tw = tooltip.offsetWidth || 340;
                const th = tooltip.offsetHeight || 80;
                let x = e.clientX + pad;
                let y = e.clientY + pad;
                if (x + tw > window.innerWidth - pad) x = e.clientX - tw - pad;
                if (y + th > window.innerHeight - pad) y = e.clientY - th - pad;
                tooltip.style.left = x + 'px';
                tooltip.style.top = y + 'px';
            }
        });
