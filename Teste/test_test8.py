from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def test_test8(driver):
    wait = WebDriverWait(driver, 5)
    driver.get("https://the-internet.herokuapp.com/javascript_alerts")
    driver.find_element(By.CSS_SELECTOR, "button[onclick='jsConfirm()']").click()
    alerta_confirm = wait.until(EC.alert_is_present())
    alerta_confirm.dismiss()

    assert driver.find_element(By.ID, "result").text == "You clicked: Cancel"

    driver.find_element(By.CSS_SELECTOR, "button[onclick='jsPrompt()']").click()
    alerta_prompt = wait.until(EC.alert_is_present())
    alerta_prompt.send_keys("Flashnet Brasov")
    alerta_prompt.accept()

    assert driver.find_element(By.ID, "result").text == "You entered: Flashnet Brasov"
