export let loggedInUser = null
export const clientSessionId = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" //randomString(32)

export async function updateUserInfo() {
  loggedInUser = {
    username: "SmashFan",
    lastSessionSlot: -1
  };
  let lastSessionSlot = -1;
  for (let s = 0; s < 5; s++) {
    if (localStorage.getItem(`sessionData${s || ""}_${loggedInUser.username}`)) {
      lastSessionSlot = s;
      break;
    }
  }
  loggedInUser.lastSessionSlot = lastSessionSlot;
  return [true, 200];
}

//this may not need to be a class?
class SaveData {
    forceTitleCleanUp = false;

    checkTitleCleanUp() {
        if (!this.forceTitleCleanUp) return false;
        return true;
    }

    saveTitle(selectedMusic, bgmForced) {
        console.log(selectedMusic, bgmForced);
        const saveData = {
            selectedMusic,
            bgmForced
        };
        console.log(saveData);
        localStorage.setItem('titleSceneSave', JSON.stringify(saveData));
    }

    getTitleSave() {
        const savedData = localStorage.getItem('titleSceneSave');
        if (savedData) {
            const data = JSON.parse(savedData);
            return {
                selectedMusic: data.selectedMusic,
                bgmForced: data.bgmForced
            };
        }
        return null;
    }

    saveStarter() {
        const saveData = {};
        localStorage.setItem('starterSceneSave', JSON.stringify(saveData));
    }

    getStarterSave() {
        const savedData = localStorage.getItem('starterSceneSave');
        if (savedData) {
            const data = JSON.parse(savedData);
            return {};
        }
        return null;
    }

    saveBattle() {
        this.forceTitleCleanUp = true;
        const saveData = {};
        localStorage.setItem('starterSceneSave', JSON.stringify(saveData));
    }

    getBattleSave() {
        const savedData = localStorage.getItem('starterSceneSave');
        if (savedData) {
            const data = JSON.parse(savedData);
            return {};
        }
        return null;
    }
}

export const saveData = new SaveData()