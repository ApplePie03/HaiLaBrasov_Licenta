from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
    
def test_test3(driver):
    wait = WebDriverWait(driver, 10)
    driver.get("https://the-internet.herokuapp.com/dynamic_loading/1")
    start_btn = driver.find_element(By.CSS_SELECTOR, "#start button")
    start_btn.click()

    mesaj_final = wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, "#finish h4")))

    assert "Hello World!" in mesaj_final.text

    print("Textul a trecut!")

    driver.quit()