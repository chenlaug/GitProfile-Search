const inputName = async () => {
  const userName = document.getElementById("SearchUser").value;
  const profile = await GetProfilt(userName);
  setIUnfo(profile);
};

const GetProfilt = async (name) => {
  name = name.trim().toLowerCase();
  if (name.length === 0) {
    document.getElementById("etat").textContent = "Name Cant be empty";
    return null;
  }
  try {
    const res = await fetch(`https://api.github.com/users/${name}`);
    if (!res.ok) {
      document.getElementById("etat").textContent =
        `Response status: ${res.status}`;
      return null;
    }
    return await res.json();
  } catch (err) {
    document.getElementById("etat").textContent = "Network error, try again";
    return null;
  }
};

const setIUnfo = (profile) => {
  if (!profile) {
    document.getElementById("CardProfile").style.display = "none";
    return;
  }
  document.getElementById("etat").textContent = "";
  document.getElementById("CardProfile").style.display = "block";
  document.getElementById("name").textContent = `@${profile.login}`;
  document.getElementById("followers").textContent = `${profile.followers}`;
  document.getElementById("following").textContent = `${profile.following}`;
  document.getElementById("LinkProfile").href = `${profile.html_url}`;
  document.getElementById("twitter_username").textContent =
    profile.twitter_username || "N/A";
  document.getElementById("blog").textContent = profile.blog || "N/A";
  document.getElementById("email").textContent = profile.email || "N/A";
  document.getElementById("bio").textContent = profile.bio || "N/A";
  document.getElementById("company").textContent = profile.company || "N/A";
  document.getElementById("public_repos").textContent =
    `${profile.public_repos} repositories`;

  const image = document.getElementById("imageDuProfile");
  image.src = `${profile.avatar_url}`;
  image.alt = `${profile.login}`;
};
