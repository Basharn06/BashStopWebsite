let profileService;

class ProfileService
{
    getHeaders()
    {
        try {
            return userService.getHeaders(); // helper
        }
        catch (e) {
            return {};
        }
    }

    loadProfile()
    {
        if(!userService.isLoggedIn())
        {
            showLoginForm();
            return;
        }

        const url = `${config.baseUrl}/profile`;
        const headers = this.getHeaders();

        axios.get(url, { headers }) // load
             .then(response => {
                 templateBuilder.build("profile", response.data, "main")
             })
             .catch(() => {
                 const data = { error: "Load profile failed." };
                 templateBuilder.append("error", data, "errors")
             })
    }

    updateProfile(profile)
    {
        if(!userService.isLoggedIn())
        {
            showLoginForm();
            return;
        }

        const url = `${config.baseUrl}/profile`;
        const headers = this.getHeaders();

        axios.put(url, profile, { headers }) // save
             .then(() => {
                 const data = { message: "The profile has been updated." };
                 templateBuilder.append("message", data, "errors")
             })
             .catch(() => {
                 const data = { error: "Save profile failed." };
                 templateBuilder.append("error", data, "errors")
             })
    }
}

document.addEventListener("DOMContentLoaded", () => {
   profileService = new ProfileService();
});
