from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import StaleElementReferenceException

def test_hailabrasov_navigare(driver):
    wait = WebDriverWait(driver, 5)
    driver.get("http://localhost:5173")
    locations_button = driver.find_element(By.XPATH, "//*[@id='root']/div/div/nav/div/div/div[2]/a[2]")
    locations_button.click()
    
    page_url = wait.until(EC.url_contains("locatii"))
    
    assert "/locatii" in driver.current_url

    for _ in range(3):
        try:
            events_button = wait.until(EC.element_to_be_clickable((By.XPATH, "//*[@id='root']/div/div/nav/div/div/div[2]/a[1]")))
            events_button.click()
            break
        except StaleElementReferenceException:
            pass      
    
    events_header = wait.until(EC.visibility_of_element_located((By.XPATH, "//*[@id='root']/div/div/div[1]/div/div[1]/h1")))
    
    assert "/evenimente" in driver.current_url
    print("Testul de navigare a trecut cu succes")
