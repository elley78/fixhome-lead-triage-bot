from pyairtable import Api

from config import AIRTABLE_API_KEY, AIRTABLE_BASE_ID, AIRTABLE_TABLE_NAME

api = Api(AIRTABLE_API_KEY)
table = api.table(AIRTABLE_BASE_ID, AIRTABLE_TABLE_NAME)


def create_lead(lead: dict, source: str) -> str:
    record = table.create(
        {
            "Name": lead["name"],
            "Contact": lead["contact"],
            "Service Type": lead["service_type"],
            "Urgency": lead["urgency"],
            "Lead Quality": lead["lead_quality"],
            "Summary": lead["summary"],
            "Source": source,
        }
    )
    return record["id"]
