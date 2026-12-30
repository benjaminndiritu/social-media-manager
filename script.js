document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(".connect-btn");

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const platform = button.dataset.platform;

            alert(
                platform +
                " connection is not configured yet. Secure login will be added in the next development stage."
            );

        });

    });

});
