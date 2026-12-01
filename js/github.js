(function () {
  'use strict';

  var user = 'abubakkarsajiddev';
  var api = 'https://api.github.com/users/' + user;
  var status = document.getElementById('github-status');
  var recent = document.getElementById('github-recent');
  var updated = document.getElementById('github-updated');

  function externalLink(url, label) {
    var link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    return link;
  }

  function fallback(id, message) {
    var list = document.getElementById(id);
    list.textContent = '';
    var item = document.createElement('li');
    item.textContent = message;
    list.appendChild(item);
  }

  function setText(id, value) {
    var element = document.getElementById(id);
    if (element) element.textContent = Number(value).toLocaleString();
  }

  function getJson(url) {
    return fetch(url, { headers: { Accept: 'application/vnd.github+json' } }).then(function (response) {
      if (!response.ok) throw new Error('GitHub API returned ' + response.status);
      return response.json();
    });
  }

  function repoCard(repo) {
    var article = document.createElement('article');
    article.className = 'github-repo';
    var heading = document.createElement('h3');
    var link = document.createElement('a');
    link.href = repo.html_url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = repo.name + ' ↗';
    heading.appendChild(link);
    article.appendChild(heading);

    if (repo.description) {
      var description = document.createElement('p');
      description.textContent = repo.description;
      article.appendChild(description);
    }

    var meta = document.createElement('div');
    meta.className = 'github-repo-meta';
    if (repo.language) {
      var language = document.createElement('span');
      language.textContent = repo.language;
      meta.appendChild(language);
    }
    var stars = document.createElement('span');
    stars.textContent = '★ ' + Number(repo.stargazers_count || 0).toLocaleString();
    meta.appendChild(stars);
    var date = document.createElement('span');
    date.textContent = 'Updated ' + new Date(repo.updated_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    meta.appendChild(date);
    article.appendChild(meta);
    if (repo.homepage && /^https?:\/\//i.test(repo.homepage)) {
      var homepage = document.createElement('p');
      var homepageLink = document.createElement('a');
      homepageLink.href = repo.homepage;
      homepageLink.target = '_blank';
      homepageLink.rel = 'noopener noreferrer';
      homepageLink.textContent = 'Project website ↗';
      homepage.appendChild(homepageLink);
      article.appendChild(homepage);
    }
    return article;
  }

  getJson(api).then(function (profile) {
    setText('github-repos', profile.public_repos);
    setText('github-followers', profile.followers);
    setText('github-gists', profile.public_gists);
    if (profile.avatar_url) document.querySelector('[data-github-avatar]').src = profile.avatar_url;
    status.textContent = 'Live profile data from GitHub';
  }).catch(function () {
    status.textContent = 'Live profile data is temporarily unavailable. View the profile on GitHub.';
  });

  getJson(api + '/repos?sort=updated&direction=desc&per_page=100&type=owner').then(function (repos) {
    var owned = repos.filter(function (repo) { return !repo.fork; });
    recent.textContent = '';
    owned.slice(0, 6).forEach(function (repo) {
      recent.appendChild(repoCard(repo));
    });
    if (!recent.children.length) throw new Error('No public repositories returned');
    updated.textContent = 'Fetched ' + new Date().toLocaleString();

    setText('github-stars', owned.reduce(function (sum, repo) { return sum + (repo.stargazers_count || 0); }, 0));
    setText('github-forks', owned.reduce(function (sum, repo) { return sum + (repo.forks_count || 0); }, 0));

    var counts = {};
    owned.forEach(function (repo) { if (repo.language) counts[repo.language] = (counts[repo.language] || 0) + 1; });
    var languages = document.getElementById('github-languages');
    languages.textContent = '';
    Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b); }).slice(0, 6).forEach(function (name) {
      var item = document.createElement('li');
      item.textContent = name + ' · ' + counts[name] + (counts[name] === 1 ? ' repository' : ' repositories');
      languages.appendChild(item);
    });
    if (!languages.children.length) fallback('github-languages', 'No language data is available.');

    var popular = document.getElementById('github-popular');
    popular.textContent = '';
    owned.slice().sort(function (a, b) { return b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name); }).slice(0, 5).forEach(function (repo) {
      var item = document.createElement('li');
      item.appendChild(externalLink(repo.html_url, repo.name));
      item.appendChild(document.createTextNode(' · ★ ' + repo.stargazers_count));
      popular.appendChild(item);
    });

    var homepages = document.getElementById('github-homepages');
    homepages.textContent = '';
    owned.filter(function (repo) { return repo.homepage && /^https?:\/\//i.test(repo.homepage); }).slice(0, 8).forEach(function (repo) {
      var item = document.createElement('li');
      item.appendChild(externalLink(repo.homepage, repo.name + ' ↗'));
      var source = document.createElement('span');
      source.textContent = 'Homepage linked from the GitHub repository';
      item.appendChild(source);
      homepages.appendChild(item);
    });
    if (!homepages.children.length) fallback('github-homepages', 'No repository homepage links are available right now.');
  }).catch(function () {
    recent.innerHTML = '<p class="github-note">Recent repositories could not load right now. <a href="https://github.com/abubakkarsajiddev?tab=repositories" target="_blank" rel="noopener noreferrer">Browse them on GitHub ↗</a></p>';
    fallback('github-languages', 'Language data is temporarily unavailable.');
    fallback('github-popular', 'Repository rankings are temporarily unavailable.');
    fallback('github-homepages', 'Linked websites are temporarily unavailable.');
  });
}());
