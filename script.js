(function () {
        var pages = ["start", "no-ielts", "all", "guides", "checklist"];
        function currentPage() {
          var h = (location.hash || "").replace("#", "");
          return pages.indexOf(h) >= 0 ? h : "start";
        }
        function show() {
          var p = currentPage();
          pages.forEach(function (id) {
            document.getElementById("page-" + id).classList.toggle("active", id === p);
          });
          var links = document.querySelectorAll("nav.tabs a");
          links.forEach(function (a) {
            if (a.getAttribute("data-page") === p) { a.setAttribute("aria-current", "page"); }
            else { a.removeAttribute("aria-current"); }
          });
          window.scrollTo(0, 0);
        }
        window.addEventListener("hashchange", show);
        show();

        // IELTS filter on the "All Scholarships" page (in-memory only, nothing is saved)
        var filterBtns = document.querySelectorAll(".filters button");
        var cards = document.querySelectorAll("#all-cards .card");
        filterBtns.forEach(function (btn) {
          btn.addEventListener("click", function () {
            var f = btn.getAttribute("data-filter");
            filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
            cards.forEach(function (c) {
              c.hidden = !(f === "all" || c.getAttribute("data-ielts") === f);
            });
          });
        });
      })();
