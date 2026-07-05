from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def test_hailabrasov_login(driver):
    driver.get("http://localhost:5173/autentificare")
    email_input = driver.find_element(By.NAME, "email")
    password_input = driver.find_element(By.NAME, "password")
    submit_button = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
    
    email_input.send_keys("stratulat.raducu@yahoo.com")
    password_input.send_keys("ionutradu")
    submit_button.click()
    
    wait = WebDriverWait(driver, 5)
    wait.until(EC.text_to_be_present_in_element((By.XPATH, '//*[@id="root"]/div/div/nav/div/div/div[2]/button/span'), "Ieșire"))
    
    assert "/" in driver.current_url, f"Logarea a esuat"
    print("S-a efectuat logarea cu succes")
    driver.save_screenshot("Logare_succes.png")
    