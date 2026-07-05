from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select

def test_verificare_checkboxuri(driver):
    driver.get("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php")
    dropdown_element = driver.find_element(By.ID, "state")
    dropdown_menu = Select(dropdown_element)
    dropdown_menu.select_by_visible_text("NCR")

    assert dropdown_menu.first_selected_option.text == "NCR"

    driver.get("https://the-internet.herokuapp.com/checkboxes")
    checkboxes = driver.find_elements(By.CSS_SELECTOR, "input[type='checkbox']")

    for checkbox in checkboxes:
        if not checkbox.is_selected():
            checkbox.click()

    assert checkboxes[0].is_selected()

    assert checkboxes[1].is_selected()
