function openInvite() {
      const flap = document.getElementById('flap');
      flap.classList.add('opened');
      setTimeout(() => {
        document.getElementById('envelope-screen').style.display = 'none';
        document.getElementById('invite').style.display = 'grid';
      }, 1000); // wait for flap animation
    }