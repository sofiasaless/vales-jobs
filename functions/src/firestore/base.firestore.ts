import { Collections } from "./collections.enum";
import { db } from "./config";

export class BaseFirestore {
  protected COLLECTION_NAME: Collections;

  constructor(collection: Collections) {
    this.COLLECTION_NAME = collection;
  }

  protected setup() {
    return db.collection(this.COLLECTION_NAME);
  }

  protected idToDocumentReference(id: string, collection?: Collections) {
    return db.collection(collection || this.COLLECTION_NAME).doc(id);
  }
}
