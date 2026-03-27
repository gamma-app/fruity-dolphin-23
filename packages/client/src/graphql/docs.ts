import { gql } from '@apollo/client'

export const GET_DOCS = gql`
  query GetDocs {
    docs {
      id
      title
      createdAt
      updatedAt
      createdBy { id name avatarUrl }
      updatedBy { id name avatarUrl }
    }
  }
`

export const GET_DOC = gql`
  query GetDoc($id: ID!) {
    doc(id: $id) {
      id
      title
      content
      createdAt
      updatedAt
      createdBy { id name avatarUrl }
      updatedBy { id name avatarUrl }
    }
  }
`

export const CREATE_DOC = gql`
  mutation CreateDoc($input: CreateDocInput!) {
    createDoc(input: $input) {
      id
      title
    }
  }
`

export const UPDATE_DOC = gql`
  mutation UpdateDoc($id: ID!, $input: UpdateDocInput!) {
    updateDoc(id: $id, input: $input) {
      id
      title
      content
    }
  }
`

export const DELETE_DOC = gql`
  mutation DeleteDoc($id: ID!) {
    deleteDoc(id: $id) {
      id
    }
  }
`
