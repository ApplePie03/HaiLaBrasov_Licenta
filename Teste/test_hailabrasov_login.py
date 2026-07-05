from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from helpers import login_as

def test_hailabrasov_login(driver):
    login_as(driver, "test@organizator.com", "ionutradu")

    wait = WebDriverWait(driver, 5)
    logout_button = wait.until(EC.text_to_be_present_in_element((By.XPATH, '//*[@id="root"]/div/div/nav/div/div/div[2]/button/span'), "Ieșire"))

    assert logout_button == True

    assert "/" in driver.current_url, f"Logarea a esuat"
    print("S-a efectuat logarea cu succes")

    