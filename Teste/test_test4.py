from selenium.webdriver.common.by import By

def test_test4(driver):
    driver.get("https://the-internet.herokuapp.com/forgot_password")
    email_input = driver.find_element(By.ID, "email")
    email_input.send_keys("Stratulat.raducu@yahoo.com")
    submit_button = driver.find_element(By.ID, "form_submit")
    submit_button.click()
    driver.save_screenshot("succes_parola.png")
