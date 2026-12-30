const team = document.querySelector('.team-accordion');
const list = document.createElement('div');
list.className = 'team-name-list';
const panel = document.createElement('div');
panel.className = 'team-profile-panel';
panel.id = 'team-profile-panel';
panel.setAttribute('role', 'region');

for (const person of team.querySelectorAll('.team-person')) {
  const content = person.querySelector('.person-content');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = content.querySelector('img').alt;
  button.id = 'member-' + list.childElementCount;
  button.setAttribute('aria-controls', panel.id);
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => {
    const previous = list.querySelector('[aria-expanded=true]');
    previous?.setAttribute('aria-expanded', 'false');
    if (previous === button) {
      panel.replaceChildren();
      panel.removeAttribute('aria-labelledby');
      return;
    }
    button.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-labelledby', button.id);
    panel.replaceChildren(content);
  });
  list.append(button);
}
team.replaceChildren(list, panel);
team.classList.add('team-index');
