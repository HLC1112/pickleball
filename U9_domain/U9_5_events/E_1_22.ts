/**
 * E_1_22: Team Round Win Failure Event
 * This event is published when a team round win operation fails.
 * It carries the reason for the failure.
 * 
 * Fields:
 *   - reason: Failure reason description, string type
 */
export class E_1_22 {
  readonly reason: string;

  /**
   * Constructor that accepts the failure reason and assigns it to the read-only property.
   * @param reason - Failure reason description
   */
  constructor(reason: string) {
    this.reason = reason;
  }
}
