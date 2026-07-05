import time
from selenium.webdriver.common.by import By

    
def test_test2(driver):
    driver.get("https://the-internet.herokuapp.com/login")

    username_input = driver.find_element(By.ID, "username")
    password_input = driver.find_element(By.ID, "password")
    login_btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")

    username_input.send_keys("tomsmith")
    password_input.send_keys("SuperSecretPassword!")
    login_btn.click()

    time.sleep(3)