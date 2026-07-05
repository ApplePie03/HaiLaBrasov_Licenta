from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import os

img_def = os.path.abspath("img_def.png")

def test_logare_organizator(driver):
    driver.get("http://localhost:5173/autentificare")
    email_input = driver.find_element(By.NAME, "email")
    password_input = driver.find_element(By.NAME, "password")
    submit_button = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
    
    email_input.send_keys("test@organizator.com")
    password_input.send_keys("ionutradu")
    submit_button.click()
    
    assert "localhost:5173" in driver.current_url
    
    wait = WebDriverWait(driver, 5)
    wait.until(EC.element_to_be_clickable((By.LINK_TEXT, "Adaugă Eveniment"))).click()
    
    assert "localhost:5173/adauga-eveniment" in driver.current_url
    
    driver.find_element(By.NAME, "title").send_keys("Eveniment1")
    driver.find_element(By.NAME, "startDate").send_keys("10-10-2030")
    driver.find_element(By.NAME, "endDate").send_keys("10-10-2030")
    driver.find_element(By.NAME, "address").send_keys("Piata Sfatului, Brasov")
    driver.find_element(By.XPATH, "//*[@id='root']/div/div/nav/div/div/div[2]/a[4]").click()
    driver.find_element(By.CSS_SELECTOR, "input[type='file']").send_keys(img_def)
    driver.find_element(By.NAME, "description").send_keys("Lorem ipsum")
    
    driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
    
    success_message = wait.until(EC.visibility_of_element_located((By.ID, "notification")))
    
    assert success_message.text == "Evenimentul a fost trimis spre moderare."
