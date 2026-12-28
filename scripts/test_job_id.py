import unittest

from job_id import job_id


class JobIdTest(unittest.TestCase):
    def test_same_job_from_two_sources(self):
        self.assertEqual(job_id("Demo Fintech Ltd.", "Junior Full-Stack Developer"),
                         job_id("demo fintech", "junior full stack developer"))

    def test_hebrew_company_suffix(self):
        self.assertEqual(job_id('חברת דמו בע"מ', "מפתח/ת ג'וניור"), job_id("חברת דמו", "מפתחת גוניור"))

    def test_different_titles_stay_apart(self):
        self.assertNotEqual(job_id("Demo Fintech", "Backend Developer"),
                            job_id("Demo Fintech", "Frontend Developer"))


if __name__ == "__main__":
    unittest.main()
