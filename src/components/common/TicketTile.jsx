import React from "react";
import Card from "react-bootstrap/Card";

const TicketTile = ({ ticket }) => {
  return (
    <Card style={{ width: "100%", maxWidth: "28rem" }}>
      {ticket.imageUrl && (
        <Card.Img variant="top" src={ticket.imageUrl} alt={ticket.title} />
      )}
      <Card.Body>
        <Card.Title>{ticket.title}</Card.Title>
        <Card.Text>{ticket.description}</Card.Text>
        <Card.Text>
          <strong>Status:</strong> {ticket.status}
        </Card.Text>
        {ticket.reason && (
          <Card.Text>
            <strong>Solution:</strong> {ticket.reason}
          </Card.Text>
        )}
        {ticket.createdAt && (
          <Card.Text className="text-muted">
            {new Date(ticket.createdAt).toLocaleDateString()}
          </Card.Text>
        )}
      </Card.Body>
    </Card>
  );
};

export default TicketTile;
