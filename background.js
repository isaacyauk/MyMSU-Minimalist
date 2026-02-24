function restyleDomElements() {
  // A helper method containing the standard payload formatting for sending an item to the DOM via XPath
  function removeByXPath(xpath) {
    const result = document.evaluate(
      xpath,
      document,
      null,
      XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,
      null
    );

    for (let i = 0; i < result.snapshotLength; i++) {
      result.snapshotItem(i)?.remove();
    }
  }


  // Remove all "Documentation" links that are scattered haphazardly throughout site
  // removeByXPath("//span[contains(., 'Documentation')]/ancestor::a")

  // Remove "Campus Apps & Resources" from navbar and active tab underliner, since its logic is based on how many buttons there are.
  removeByXPath("//button[contains(., 'Campus Apps & Resources')]")
  removeByXPath("//button[contains(., 'View All Cards')]")
  removeByXPath("//span[contains(., 'Campus Apps & Resources')]/ancestor::a")
  removeByXPath("//span[contains(., 'All Cards')]/ancestor::a")
  removeByXPath("//span[contains(@class, 'MuiTabs-indicator')]")

  // Remove "View Profile" and "Personal Information" since they are both either irrelevant and/or accessible from elsewhere.
  removeByXPath("//p[contains(., 'Account expanded')]/..//span[contains(., 'View Profile')]/ancestor::a")
  removeByXPath("//p[contains(., 'Account expanded')]/..//span[contains(., 'Personal Information')]/ancestor::div[2]")
  removeByXPath("//hr")

  // Remove Cards on "Home"
  removeByXPath("//h2//span[contains(., 'Welcome to MyMSU')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'navMSU')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'FERPA')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'To-Do List')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'Canvas')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'Web Links')]/ancestor::section")
  
  // Remove Cards and elements on "Employee Services"
  removeByXPath("//h2//span[contains(., 'Leave')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'Benefits Enrollment')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'Chrome River')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'Dependent Partial Tuition Waiver')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'Intellectual Property Agreement')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'Vehicle Policy Form')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'Pay Stubs')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'Employee Dashboard')]/ancestor::section")

  // Remove Cards on "Personal Information"
  removeByXPath("//h2//span[contains(., 'Chosen Name')]/ancestor::section")

  // Remove Cards on "Billing & Payment"
  removeByXPath("//h2//span[contains(., 'Insurance Selection')]/ancestor::section")

  // Remove Cards on "Registration & Records"
  removeByXPath("//h2//span[contains(., 'Unofficial Transcript')]/ancestor::section")
  removeByXPath("//h2//span[contains(., 'Graduation Application')]/ancestor::section")

  // Remove flexbox grid wrapping.
  const gridElement = document.querySelector("#dashboard-grid-container");
  if (gridElement) {
    gridElement.style.flexWrap = 'nowrap';
  }

  // Remove fixed height from all cards
  document.querySelectorAll("[id^='card_container'] > div").forEach(card => {
    card.style.height = 'auto';
  });

  // Add Bold to all list elements, making UI options stand out more.
  document.querySelectorAll("#maincontent li span").forEach(el => {
    el.style.fontWeight = 'bold';
  });
  
  // Add a light header to all list Headers, making the header vy for the user's attention less intense.
  document.querySelectorAll("#maincontent h2 span").forEach(el => {
    el.style.fontWeight = '300';
  });

  const style = document.createElement('style');
  style.textContent = `
  .MuiTabs-flexContainer {
    justify-content: center !important;
  }
  `;
  document.head.appendChild(style);
}

let lastUrl = location.href;

document.addEventListener('DOMContentLoaded', () => {
  restyleDomElements();

  new MutationObserver(() => {
    // For some reason, elluciancloud doesn't load page elements after DOM elements are removed. Baking in a simple refresh to handle the flaky removal.
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      location.reload();
      return;
    }
    restyleDomElements();
  }).observe(document.body, { subtree: true, childList: true });
});